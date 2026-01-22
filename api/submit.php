<?php
/**
 * API для обработки заявок с формы сайта asktab.ru
 * Соответствует требованиям 152-ФЗ о персональных данных
 */

require_once __DIR__ . '/config.php';

// Устанавливаем CORS заголовки
setCorsHeaders();

// Обработка preflight запроса
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Принимаем только POST запросы
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Метод не разрешен']);
    exit();
}

// Получаем данные из тела запроса
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Неверный формат данных']);
    exit();
}

// Валидация обязательных полей
$errors = [];

// Имя (опционально, но рекомендуется)
$name = trim($data['name'] ?? '');

// Email (обязательно)
$email = trim($data['email'] ?? '');
if (empty($email)) {
    $errors['email'] = 'Email обязателен';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Неверный формат email';
}

// Телефон (обязательно)
$phone = trim($data['phone'] ?? '');
if (empty($phone)) {
    $errors['phone'] = 'Телефон обязателен';
} elseif (!preg_match('/^[\+\d\s\-\(\)]{7,20}$/', $phone)) {
    $errors['phone'] = 'Неверный формат телефона';
}

// Согласие на обработку ПД (обязательно по 152-ФЗ)
$consent = (bool)($data['consent'] ?? false);
if (!$consent) {
    $errors['consent'] = 'Необходимо согласие на обработку персональных данных';
}

// Согласие на рекламу (опционально)
$marketingConsent = (bool)($data['marketing_consent'] ?? false);

// Если есть ошибки - возвращаем их
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Ошибки валидации',
        'errors' => $errors
    ]);
    exit();
}

try {
    $pdo = getDbConnection();

    // Получаем IP адрес (для логирования согласия по 152-ФЗ)
    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    // Берем первый IP если несколько
    if (strpos($ip, ',') !== false) {
        $ip = trim(explode(',', $ip)[0]);
    }

    // User Agent для дополнительной идентификации
    $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';

    // Источник (referer)
    $source = $_SERVER['HTTP_REFERER'] ?? '';

    // UTM метки (если переданы)
    $utmSource = trim($data['utm_source'] ?? '');
    $utmMedium = trim($data['utm_medium'] ?? '');
    $utmCampaign = trim($data['utm_campaign'] ?? '');

    // Сохраняем заявку в базу данных
    $sql = "INSERT INTO leads (
        name,
        email,
        phone,
        consent_personal_data,
        consent_marketing,
        consent_datetime,
        consent_ip,
        user_agent,
        source_url,
        utm_source,
        utm_medium,
        utm_campaign,
        status,
        created_at
    ) VALUES (
        :name,
        :email,
        :phone,
        :consent_personal_data,
        :consent_marketing,
        NOW(),
        :consent_ip,
        :user_agent,
        :source_url,
        :utm_source,
        :utm_medium,
        :utm_campaign,
        'new',
        NOW()
    )";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $name,
        ':email' => $email,
        ':phone' => $phone,
        ':consent_personal_data' => 1,
        ':consent_marketing' => $marketingConsent ? 1 : 0,
        ':consent_ip' => $ip,
        ':user_agent' => substr($userAgent, 0, 500),
        ':source_url' => substr($source, 0, 500),
        ':utm_source' => substr($utmSource, 0, 100),
        ':utm_medium' => substr($utmMedium, 0, 100),
        ':utm_campaign' => substr($utmCampaign, 0, 100),
    ]);

    $leadId = $pdo->lastInsertId();

    // Логируем согласие в отдельную таблицу для аудита по 152-ФЗ
    $consentText = "Я даю согласие на обработку моих персональных данных в соответствии с Политикой конфиденциальности и ФЗ-152 «О персональных данных».";

    $consentSql = "INSERT INTO consent_logs (
        lead_id,
        email,
        consent_type,
        consent_given,
        consent_text,
        consent_version,
        ip_address,
        user_agent,
        created_at
    ) VALUES (
        :lead_id,
        :email,
        'personal_data',
        1,
        :consent_text,
        '1.0',
        :ip_address,
        :user_agent,
        NOW()
    )";

    $consentStmt = $pdo->prepare($consentSql);
    $consentStmt->execute([
        ':lead_id' => $leadId,
        ':email' => $email,
        ':consent_text' => $consentText,
        ':ip_address' => $ip,
        ':user_agent' => substr($userAgent, 0, 500),
    ]);

    // Если дано согласие на маркетинг - тоже логируем
    if ($marketingConsent) {
        $marketingText = "Я согласен получать информационные и рекламные материалы.";
        $consentStmt->execute([
            ':lead_id' => $leadId,
            ':email' => $email,
            ':consent_text' => $marketingText,
            ':ip_address' => $ip,
            ':user_agent' => substr($userAgent, 0, 500),
        ]);

        // Обновляем тип согласия для второй записи
        $pdo->exec("UPDATE consent_logs SET consent_type = 'marketing' WHERE id = LAST_INSERT_ID()");
    }

    // Отправляем уведомление на email администратора (опционально)
    sendAdminNotification($leadId, $name, $email, $phone);

    // Успешный ответ
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Заявка успешно отправлена',
        'lead_id' => $leadId
    ]);

} catch (PDOException $e) {
    logError('Database error', ['message' => $e->getMessage()]);

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Ошибка сервера. Попробуйте позже.'
    ]);
}

/**
 * Отправка уведомления администратору о новой заявке
 */
function sendAdminNotification($leadId, $name, $email, $phone) {
    if (empty(ADMIN_EMAIL)) {
        return;
    }

    $subject = "Новая заявка #{$leadId} на " . SITE_DOMAIN;

    $message = "Новая заявка с сайта " . SITE_DOMAIN . "\n\n";
    $message .= "ID заявки: {$leadId}\n";
    $message .= "Имя: " . ($name ?: 'не указано') . "\n";
    $message .= "Email: {$email}\n";
    $message .= "Телефон: {$phone}\n";
    $message .= "Время: " . date('d.m.Y H:i:s') . "\n";

    $headers = [
        'From' => 'noreply@' . SITE_DOMAIN,
        'Reply-To' => $email,
        'Content-Type' => 'text/plain; charset=utf-8',
    ];

    $headerString = '';
    foreach ($headers as $key => $value) {
        $headerString .= "{$key}: {$value}\r\n";
    }

    // mail() может не работать на всех хостингах
    // На Beget работает из коробки
    @mail(ADMIN_EMAIL, $subject, $message, $headerString);
}

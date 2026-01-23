<?php
/**
 * Конфигурация базы данных для сайта asktab.ru
 * Настройте эти параметры перед развертыванием
 */

// Режим отладки (отключите на продакшене)
define('DEBUG_MODE', false);

// Настройки базы данных MySQL
// На Beget обычно: хост = localhost, имя БД = логин_dbname
define('DB_HOST', 'localhost');
define('DB_NAME', 'your_database_name');     // Замените на имя вашей БД
define('DB_USER', 'your_database_user');     // Замените на пользователя БД
define('DB_PASS', 'your_database_password'); // Замените на пароль БД
define('DB_CHARSET', 'utf8mb4');

// Настройки сайта
define('SITE_DOMAIN', 'asktab.ru');
define('ADMIN_EMAIL', 'info@asktab.ru'); // Email для уведомлений о новых заявках

// Разрешенные источники для CORS (добавьте ваши домены)
$allowed_origins = [
    'https://asktab.ru',
    'https://www.asktab.ru',
    'http://localhost:5173',  // Для локальной разработки Vite
    'http://localhost:3000',
];

/**
 * Подключение к базе данных
 */
function getDbConnection() {
    try {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];

        return new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        if (DEBUG_MODE) {
            die("Ошибка подключения к БД: " . $e->getMessage());
        }
        die("Ошибка подключения к базе данных");
    }
}

/**
 * Настройка CORS заголовков
 */
function setCorsHeaders() {
    global $allowed_origins;

    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

    if (in_array($origin, $allowed_origins)) {
        header("Access-Control-Allow-Origin: $origin");
    }

    header("Access-Control-Allow-Methods: POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header("Access-Control-Max-Age: 86400");
    header("Content-Type: application/json; charset=utf-8");
}

/**
 * Логирование ошибок
 */
function logError($message, $data = []) {
    $logFile = __DIR__ . '/logs/errors.log';
    $logDir = dirname($logFile);

    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }

    $logEntry = date('Y-m-d H:i:s') . " | " . $message;
    if (!empty($data)) {
        $logEntry .= " | " . json_encode($data, JSON_UNESCAPED_UNICODE);
    }
    $logEntry .= "\n";

    file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);
}

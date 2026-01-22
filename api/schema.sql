-- =====================================================
-- Схема базы данных для сайта asktab.ru
-- Соответствует требованиям 152-ФЗ о персональных данных
-- =====================================================

-- Создание базы данных (выполните эту команду отдельно если БД еще не создана)
-- CREATE DATABASE IF NOT EXISTS asktab_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE asktab_db;

-- =====================================================
-- Таблица заявок (лидов)
-- =====================================================
CREATE TABLE IF NOT EXISTS leads (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    -- Персональные данные
    name VARCHAR(255) DEFAULT NULL COMMENT 'Имя контактного лица',
    email VARCHAR(255) NOT NULL COMMENT 'Email адрес',
    phone VARCHAR(50) NOT NULL COMMENT 'Телефон',

    -- Согласие на обработку ПД (обязательно по 152-ФЗ)
    consent_personal_data TINYINT(1) NOT NULL DEFAULT 1 COMMENT 'Согласие на обработку персональных данных',
    consent_marketing TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Согласие на получение рекламных материалов',
    consent_datetime DATETIME NOT NULL COMMENT 'Дата и время получения согласия',
    consent_ip VARCHAR(45) NOT NULL COMMENT 'IP адрес при получении согласия',

    -- Техническая информация
    user_agent VARCHAR(500) DEFAULT NULL COMMENT 'User Agent браузера',
    source_url VARCHAR(500) DEFAULT NULL COMMENT 'URL страницы, с которой отправлена заявка',

    -- UTM метки для аналитики
    utm_source VARCHAR(100) DEFAULT NULL COMMENT 'UTM Source',
    utm_medium VARCHAR(100) DEFAULT NULL COMMENT 'UTM Medium',
    utm_campaign VARCHAR(100) DEFAULT NULL COMMENT 'UTM Campaign',

    -- Статус обработки заявки
    status ENUM('new', 'processing', 'contacted', 'qualified', 'closed_won', 'closed_lost') NOT NULL DEFAULT 'new' COMMENT 'Статус заявки',

    -- Заметки менеджера
    notes TEXT DEFAULT NULL COMMENT 'Заметки по заявке',

    -- Временные метки
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Дата создания',
    updated_at DATETIME DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT 'Дата обновления',

    -- Индексы для быстрого поиска
    INDEX idx_email (email),
    INDEX idx_phone (phone),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_consent_datetime (consent_datetime)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Заявки с сайта';

-- =====================================================
-- Таблица логов согласий (для аудита по 152-ФЗ)
-- =====================================================
CREATE TABLE IF NOT EXISTS consent_logs (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    lead_id INT UNSIGNED DEFAULT NULL COMMENT 'ID связанной заявки',
    email VARCHAR(255) NOT NULL COMMENT 'Email пользователя',

    -- Тип согласия
    consent_type ENUM('personal_data', 'marketing', 'cookies') NOT NULL COMMENT 'Тип согласия',
    consent_given TINYINT(1) NOT NULL COMMENT 'Согласие дано (1) или отозвано (0)',

    -- Текст согласия на момент получения
    consent_text TEXT NOT NULL COMMENT 'Текст согласия, который видел пользователь',
    consent_version VARCHAR(20) NOT NULL DEFAULT '1.0' COMMENT 'Версия политики',

    -- Идентификация
    ip_address VARCHAR(45) NOT NULL COMMENT 'IP адрес',
    user_agent VARCHAR(500) DEFAULT NULL COMMENT 'User Agent',

    -- Время
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Дата и время',

    -- Индексы
    INDEX idx_lead_id (lead_id),
    INDEX idx_email (email),
    INDEX idx_consent_type (consent_type),
    INDEX idx_created_at (created_at),

    -- Внешний ключ
    FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE SET NULL

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Журнал согласий для аудита 152-ФЗ';

-- =====================================================
-- Таблица для отзыва согласия (право на забвение)
-- =====================================================
CREATE TABLE IF NOT EXISTS data_deletion_requests (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    email VARCHAR(255) NOT NULL COMMENT 'Email для удаления данных',
    request_type ENUM('deletion', 'export', 'correction') NOT NULL COMMENT 'Тип запроса',

    -- Статус обработки
    status ENUM('pending', 'processing', 'completed', 'rejected') NOT NULL DEFAULT 'pending',
    processed_at DATETIME DEFAULT NULL COMMENT 'Дата обработки',
    processed_by VARCHAR(255) DEFAULT NULL COMMENT 'Кто обработал запрос',

    -- Идентификация
    ip_address VARCHAR(45) NOT NULL,
    user_agent VARCHAR(500) DEFAULT NULL,

    -- Заметки
    notes TEXT DEFAULT NULL,

    -- Время
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Запросы на удаление/экспорт данных';

-- =====================================================
-- Представление для быстрого просмотра активных заявок
-- =====================================================
CREATE OR REPLACE VIEW active_leads AS
SELECT
    id,
    name,
    email,
    phone,
    status,
    utm_source,
    utm_medium,
    utm_campaign,
    created_at
FROM leads
WHERE status IN ('new', 'processing', 'contacted', 'qualified')
ORDER BY created_at DESC;

-- =====================================================
-- Пример запроса для экспорта данных пользователя (GDPR/152-ФЗ)
-- =====================================================
-- SELECT * FROM leads WHERE email = 'user@example.com';
-- SELECT * FROM consent_logs WHERE email = 'user@example.com';

-- =====================================================
-- Пример запроса для удаления данных пользователя (право на забвение)
-- =====================================================
-- DELETE FROM consent_logs WHERE email = 'user@example.com';
-- DELETE FROM leads WHERE email = 'user@example.com';

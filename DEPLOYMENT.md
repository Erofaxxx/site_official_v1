# Инструкция по развертыванию сайта asktab.ru на Beget

Данная инструкция описывает два варианта развертывания:
1. **Shared Hosting** (общий хостинг) - проще, дешевле, подходит для начала
2. **VPS** (виртуальный сервер) - больше контроля, подходит при росте нагрузки

---

## Содержание

1. [Сравнение вариантов](#сравнение-вариантов)
2. [Вариант 1: Shared Hosting](#вариант-1-shared-hosting-рекомендуется-для-начала)
3. [Вариант 2: VPS](#вариант-2-vps)
4. [Настройка домена](#настройка-домена)
5. [Настройка SSL сертификата](#настройка-ssl-сертификата)
6. [Создание базы данных](#создание-базы-данных)
7. [Загрузка файлов](#загрузка-файлов)
8. [Настройка API](#настройка-api)
9. [Проверка работоспособности](#проверка-работоспособности)
10. [Обслуживание и резервные копии](#обслуживание-и-резервные-копии)

---

## Сравнение вариантов

| Критерий | Shared Hosting | VPS |
|----------|----------------|-----|
| **Стоимость** | ~150-400 руб/мес | ~500-1500 руб/мес |
| **Настройка** | Простая (панель управления) | Требует знаний Linux |
| **Производительность** | Достаточно для лендинга | Высокая, масштабируемая |
| **PHP/MySQL** | Предустановлены | Нужно устанавливать |
| **SSH доступ** | Ограниченный | Полный |
| **Для кого** | Начинающие | Опытные пользователи |

**Рекомендация:** Начните с Shared Hosting. Он идеально подходит для лендинга с формой заявок.

---

## Вариант 1: Shared Hosting (Рекомендуется для начала)

### Шаг 1.1: Регистрация на Beget

1. Перейдите на [beget.com](https://beget.com)
2. Нажмите "Попробовать бесплатно" или "Зарегистрироваться"
3. Заполните форму регистрации
4. Подтвердите email
5. Выберите тариф (рекомендуется "Start" или "Pro" для начала)

### Шаг 1.2: Вход в панель управления

1. После регистрации перейдите в [cp.beget.com](https://cp.beget.com)
2. Введите логин и пароль из письма

### Шаг 1.3: Подключение домена asktab.ru

**Если домен уже куплен на другом регистраторе:**

1. В панели Beget перейдите в раздел **"Домены"**
2. Нажмите **"Добавить домен"**
3. Введите `asktab.ru`
4. На стороне регистратора домена измените NS-серверы на:
   ```
   ns1.beget.com
   ns2.beget.com
   ```
5. Дождитесь обновления DNS (до 24 часов, обычно 1-2 часа)

**Если домен не куплен:**

1. Можно купить домен прямо на Beget в разделе **"Домены" → "Регистрация"**
2. Стоимость .ru домена: ~200-300 руб/год

### Шаг 1.4: Создание сайта

1. В панели перейдите в **"Сайты"**
2. Нажмите **"Добавить сайт"**
3. Выберите домен `asktab.ru`
4. Beget создаст директорию `/asktab.ru/public_html/`

---

## Вариант 2: VPS

### Шаг 2.1: Заказ VPS на Beget

1. Перейдите на [beget.com/vps](https://beget.com/ru/cloud-vps)
2. Выберите конфигурацию:
   - **Минимум для сайта:** 1 vCPU, 1 GB RAM, 10 GB SSD (~500 руб/мес)
   - **Рекомендуется:** 2 vCPU, 2 GB RAM, 20 GB SSD (~800 руб/мес)
3. Выберите ОС: **Ubuntu 22.04 LTS**
4. Оплатите и дождитесь создания сервера

### Шаг 2.2: Подключение к серверу

```bash
# Подключитесь по SSH (IP и пароль придут на email)
ssh root@ВАШ_IP_АДРЕС
```

### Шаг 2.3: Установка необходимого ПО

```bash
# Обновление системы
apt update && apt upgrade -y

# Установка Nginx
apt install nginx -y

# Установка PHP и необходимых модулей
apt install php8.1-fpm php8.1-mysql php8.1-curl php8.1-mbstring php8.1-xml -y

# Установка MySQL
apt install mysql-server -y

# Запуск сервисов
systemctl enable nginx php8.1-fpm mysql
systemctl start nginx php8.1-fpm mysql
```

### Шаг 2.4: Настройка MySQL

```bash
# Запуск безопасной настройки
mysql_secure_installation

# Вход в MySQL
mysql -u root -p

# Создание базы данных и пользователя
CREATE DATABASE asktab_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'asktab_user'@'localhost' IDENTIFIED BY 'ВАШ_ПАРОЛЬ';
GRANT ALL PRIVILEGES ON asktab_db.* TO 'asktab_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Шаг 2.5: Настройка Nginx

```bash
# Создайте конфигурацию сайта
nano /etc/nginx/sites-available/asktab.ru
```

Содержимое файла:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name asktab.ru www.asktab.ru;
    root /var/www/asktab.ru;
    index index.html index.php;

    # Frontend (SPA)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API (PHP)
    location /api/ {
        alias /var/www/asktab.ru/api/;
        location ~ \.php$ {
            fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
            fastcgi_param SCRIPT_FILENAME $request_filename;
            include fastcgi_params;
        }
    }

    # Безопасность
    location ~ /\. {
        deny all;
    }

    location ~* \.(log|sql)$ {
        deny all;
    }
}
```

```bash
# Активация конфигурации
ln -s /etc/nginx/sites-available/asktab.ru /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

### Шаг 2.6: Создание директории сайта

```bash
mkdir -p /var/www/asktab.ru/api
chown -R www-data:www-data /var/www/asktab.ru
```

---

## Настройка домена

### Для Shared Hosting (если домен на другом регистраторе)

1. Войдите в панель управления вашего регистратора домена
2. Найдите раздел "DNS" или "NS-серверы"
3. Укажите NS-серверы Beget:
   ```
   ns1.beget.com
   ns2.beget.com
   ```

### Для VPS

Настройте A-записи у регистратора:

| Тип | Имя | Значение |
|-----|-----|----------|
| A | @ | IP_ВАШЕГО_VPS |
| A | www | IP_ВАШЕГО_VPS |

---

## Настройка SSL сертификата

### На Shared Hosting Beget

1. В панели перейдите в **"SSL сертификаты"**
2. Выберите ваш домен
3. Нажмите **"Бесплатный сертификат Let's Encrypt"**
4. Дождитесь выпуска (обычно 5-10 минут)
5. Включите переадресацию HTTP → HTTPS

### На VPS

```bash
# Установка Certbot
apt install certbot python3-certbot-nginx -y

# Получение сертификата
certbot --nginx -d asktab.ru -d www.asktab.ru

# Автоматическое обновление (уже настроено)
systemctl enable certbot.timer
```

---

## Создание базы данных

### На Shared Hosting Beget

1. В панели перейдите в **"MySQL"**
2. Нажмите **"Добавить базу данных"**
3. Укажите имя: `asktab_db` (полное имя будет `логин_asktab_db`)
4. Запишите автоматически созданный пароль
5. Нажмите на базу данных и выберите **"phpMyAdmin"**
6. В phpMyAdmin:
   - Выберите базу данных слева
   - Перейдите на вкладку **"SQL"**
   - Скопируйте содержимое файла `api/schema.sql`
   - Нажмите **"Выполнить"**

### На VPS

```bash
# Импорт схемы
mysql -u asktab_user -p asktab_db < /var/www/asktab.ru/api/schema.sql
```

---

## Загрузка файлов

### Шаг 1: Сборка проекта

На вашем компьютере выполните:

```bash
# Перейдите в папку проекта
cd /путь/к/site_official_v1

# Установите зависимости
npm install

# Соберите проект
npm run build

# Результат будет в папке dist/
```

### Шаг 2: Загрузка на Shared Hosting

**Способ 1: Через файловый менеджер Beget**

1. В панели перейдите в **"Файловый менеджер"**
2. Откройте `/asktab.ru/public_html/`
3. Удалите файлы-заглушки если есть
4. Загрузите содержимое папки `dist/`
5. Загрузите папку `api/` целиком

**Способ 2: Через FTP**

1. Используйте FileZilla или другой FTP-клиент
2. Данные для подключения:
   - Хост: `ftp.beget.com` или `ВАШ_ЛОГИН.beget.tech`
   - Логин: ваш логин Beget
   - Пароль: пароль от панели
   - Порт: 21
3. Загрузите файлы в `/asktab.ru/public_html/`

**Способ 3: Через SSH (если включен)**

```bash
# Подключение
ssh ВАШ_ЛОГИН@ВАШ_ЛОГИН.beget.tech

# Переход в директорию
cd asktab.ru/public_html/

# Или используйте scp для загрузки
scp -r dist/* ВАШ_ЛОГИН@ВАШ_ЛОГИН.beget.tech:~/asktab.ru/public_html/
scp -r api/ ВАШ_ЛОГИН@ВАШ_ЛОГИН.beget.tech:~/asktab.ru/public_html/
```

### Шаг 3: Загрузка на VPS

```bash
# С вашего компьютера
scp -r dist/* root@IP_СЕРВЕРА:/var/www/asktab.ru/
scp -r api/* root@IP_СЕРВЕРА:/var/www/asktab.ru/api/

# На сервере установите права
chown -R www-data:www-data /var/www/asktab.ru
chmod -R 755 /var/www/asktab.ru
chmod 600 /var/www/asktab.ru/api/config.php
```

---

## Настройка API

### Шаг 1: Редактирование конфигурации

Отредактируйте файл `api/config.php`:

```php
// Настройки базы данных
define('DB_HOST', 'localhost');
define('DB_NAME', 'ваш_логин_asktab_db');  // На Beget: логин_имя_базы
define('DB_USER', 'ваш_логин_asktab_db');  // На Beget: обычно совпадает с именем БД
define('DB_PASS', 'пароль_от_базы');

// Настройки сайта
define('SITE_DOMAIN', 'asktab.ru');
define('ADMIN_EMAIL', 'ваш@email.com');  // Для уведомлений о заявках

// ВАЖНО: На продакшене отключите режим отладки
define('DEBUG_MODE', false);
```

### Шаг 2: Обновление Modal.tsx

В файле `components/Modal.tsx` проверьте URL API:

```typescript
const API_URL = import.meta.env.PROD
  ? 'https://asktab.ru/api/submit.php'  // Ваш домен
  : '/api/submit.php';
```

После изменения пересоберите проект (`npm run build`).

### Шаг 3: Настройка .htaccess (для Shared Hosting)

Создайте файл `.htaccess` в корне сайта (`public_html/`):

```apache
# Перенаправление на HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# SPA маршрутизация
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule ^(.*)$ /index.html [L]

# Защита файлов
<FilesMatch "\.(sql|log|md)$">
    Order allow,deny
    Deny from all
</FilesMatch>

# Защита config.php
<Files "config.php">
    Order allow,deny
    Deny from all
</Files>

# Кэширование статики
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/jpg "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/svg+xml "access plus 1 month"
    ExpiresByType text/css "access plus 1 week"
    ExpiresByType application/javascript "access plus 1 week"
</IfModule>
```

---

## Проверка работоспособности

### 1. Проверка сайта

1. Откройте https://asktab.ru в браузере
2. Сайт должен загрузиться без ошибок
3. Проверьте навигацию между страницами

### 2. Проверка формы

1. Нажмите "Обсудить проект"
2. Заполните форму тестовыми данными
3. Отметьте согласие на обработку ПД
4. Нажмите "Отправить заявку"
5. Должно появиться сообщение "Заявка принята!"

### 3. Проверка базы данных

1. Войдите в phpMyAdmin
2. Откройте таблицу `leads`
3. Проверьте, что заявка сохранилась

### 4. Проверка при ошибках

Если форма не работает:

1. Откройте консоль браузера (F12 → Console)
2. Проверьте ошибки в сетевых запросах (F12 → Network)
3. Проверьте логи PHP:
   - Shared Hosting: в папке `api/logs/errors.log`
   - VPS: `/var/log/nginx/error.log` и `/var/log/php8.1-fpm.log`

---

## Обслуживание и резервные копии

### Автоматические бэкапы на Beget

Beget автоматически создает резервные копии. Для восстановления:

1. Перейдите в **"Резервное копирование"**
2. Выберите дату
3. Восстановите файлы или базу данных

### Ручные бэкапы

```bash
# Экспорт базы данных
mysqldump -u пользователь -p база_данных > backup_$(date +%Y%m%d).sql

# Архивирование файлов
tar -czf site_backup_$(date +%Y%m%d).tar.gz /путь/к/сайту
```

### Просмотр заявок

В phpMyAdmin выполните:

```sql
-- Все заявки
SELECT * FROM leads ORDER BY created_at DESC;

-- Новые заявки
SELECT * FROM active_leads;

-- Статистика по дням
SELECT DATE(created_at) as date, COUNT(*) as leads_count
FROM leads
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

---

## Дополнительные настройки

### Настройка email-уведомлений

На Beget Shared Hosting функция `mail()` работает из коробки. Уведомления о новых заявках будут приходить на `ADMIN_EMAIL`.

Для VPS установите Postfix:

```bash
apt install postfix -y
# Выберите "Internet Site" при настройке
```

### Защита от спама (опционально)

Добавьте в форму reCAPTCHA:

1. Зарегистрируйтесь на [google.com/recaptcha](https://www.google.com/recaptcha/admin)
2. Получите ключи API
3. Добавьте в форму (потребуется доработка кода)

### Мониторинг сайта (опционально)

Используйте бесплатные сервисы:
- [UptimeRobot](https://uptimerobot.com/) - мониторинг доступности
- [Yandex.Webmaster](https://webmaster.yandex.ru/) - индексация

---

## Чек-лист развертывания

- [ ] Зарегистрированы на Beget
- [ ] Домен подключен и работает
- [ ] SSL сертификат установлен
- [ ] База данных создана
- [ ] Таблицы созданы (schema.sql)
- [ ] Файлы сайта загружены
- [ ] config.php настроен
- [ ] .htaccess создан (для Shared)
- [ ] Форма отправляет данные
- [ ] Заявки сохраняются в БД
- [ ] Политика конфиденциальности заполнена
- [ ] Контактные данные указаны

---

## Поддержка

- **Beget техподдержка:** support@beget.com или чат в панели
- **Документация Beget:** [beget.com/ru/kb](https://beget.com/ru/kb)

---

## Стоимость (примерная на 2024)

| Услуга | Стоимость |
|--------|-----------|
| Домен .ru | ~200-300 руб/год |
| Shared Hosting (Start) | ~150-200 руб/мес |
| Shared Hosting (Pro) | ~300-400 руб/мес |
| VPS (минимум) | ~500-700 руб/мес |
| SSL сертификат | Бесплатно (Let's Encrypt) |

**Итого для Shared Hosting: ~2000-3000 руб/год**

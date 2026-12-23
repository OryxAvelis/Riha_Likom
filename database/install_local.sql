-- Local development bootstrap, run ONCE as MySQL root (not used on InfinityFree).
CREATE DATABASE IF NOT EXISTS riha_likom CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'riha_user'@'localhost' IDENTIFIED BY 'riha_pass_2025';
CREATE USER IF NOT EXISTS 'riha_user'@'127.0.0.1' IDENTIFIED BY 'riha_pass_2025';
GRANT ALL PRIVILEGES ON riha_likom.* TO 'riha_user'@'localhost';
GRANT ALL PRIVILEGES ON riha_likom.* TO 'riha_user'@'127.0.0.1';
FLUSH PRIVILEGES;

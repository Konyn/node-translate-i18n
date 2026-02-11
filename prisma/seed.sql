USE translate_i18n;

-- =====================================================
-- 🖥️ SYSTEM (idioma padrão)
-- =====================================================
INSERT INTO `System` (language, created_at, updated_at)
VALUES
  ('pt-br', NOW(), NOW()); -- pt-BR

-- =====================================================
-- 🔌 DEVICE TYPES
-- =====================================================
INSERT INTO DeviceTypes (name, code, created_at, updated_at)
VALUES
  ('Android', 'ANDROID', NOW(), NOW()),
  ('iOS', 'IOS', NOW(), NOW()),
  ('Windows', 'WINDOWS', NOW(), NOW()),
  ('MacOS', 'MACOS', NOW(), NOW());

-- =====================================================
-- 📱 DEVICES
-- =====================================================
INSERT INTO Device (name, code, description, deviceTypeId, created_at, updated_at)
VALUES
  ('','Smartphone', 'Dispositivo móvel', 1, NOW(), NOW()), -- Android
  ('','Tablet', 'Dispositivo portátil de tela grande', 2, NOW(), NOW()), -- iOS
  ('','Desktop', 'Computador de mesa', 3, NOW(), NOW()); -- Windows

-- Create Admin table for Ndithini application
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  id_number VARCHAR(50) UNIQUE NOT NULL,
  occupation VARCHAR(100),
  phone_number VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  role ENUM('super_admin', 'admin') DEFAULT 'admin',
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_id_number (id_number),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create a default super admin (optional - comment out if not needed)
-- INSERT INTO admins (first_name, last_name, email, id_number, occupation, phone_number, password, role, status)
-- VALUES ('System', 'Admin', 'admin@ndithini.com', 'ADMIN-001', 'Administrator', '0000000000', '$2a$10$...', 'super_admin', 'active');

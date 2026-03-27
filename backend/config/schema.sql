-- Furniture Store Management System Database Schema
-- Run this file to set up the database

CREATE DATABASE IF NOT EXISTS furniture_store;
USE furniture_store;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'customer') DEFAULT 'customer',
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INT DEFAULT 0,
  category_id INT,
  image_url VARCHAR(255),
  material VARCHAR(100),
  dimensions VARCHAR(200),
  color VARCHAR(100),
  weight DECIMAL(8,2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Cart table
CREATE TABLE IF NOT EXISTS cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_cart_item (user_id, product_id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
  payment_method VARCHAR(50),
  shipping_address TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Custom design requests table
CREATE TABLE IF NOT EXISTS custom_designs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  material_preference VARCHAR(200),
  color_preference VARCHAR(100),
  dimensions VARCHAR(200),
  budget DECIMAL(10,2),
  reference_image VARCHAR(255),
  status ENUM('pending', 'reviewed', 'approved', 'in_progress', 'completed', 'rejected') DEFAULT 'pending',
  admin_notes TEXT,
  estimated_price DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method ENUM('credit_card', 'debit_card', 'paypal', 'cash_on_delivery') NOT NULL,
  transaction_id VARCHAR(255),
  status ENUM('pending', 'success', 'failed') DEFAULT 'pending',
  card_last_four VARCHAR(4),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Insert default admin user (password: admin123)
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Admin', 'admin@furniture.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert sample categories
INSERT IGNORE INTO categories (name, description) VALUES
('Living Room', 'Sofas, coffee tables, TV units and more'),
('Bedroom', 'Beds, wardrobes, dressers and nightstands'),
('Dining Room', 'Dining tables, chairs, and sideboards'),
('Office', 'Desks, office chairs, and storage'),
('Outdoor', 'Garden furniture and outdoor sets');

-- Insert sample products
INSERT IGNORE INTO products (name, description, price, stock, category_id, material, dimensions, color) VALUES
('Modern Sofa', 'Comfortable 3-seater modern sofa with premium fabric upholstery', 799.99, 15, 1, 'Fabric, Wood', '220cm x 90cm x 85cm', 'Grey'),
('L-Shape Corner Sofa', 'Spacious L-shape sofa perfect for large living rooms', 1299.99, 8, 1, 'Leather, Wood', '280cm x 200cm x 90cm', 'Brown'),
('Coffee Table', 'Minimalist wooden coffee table with storage shelf', 249.99, 20, 1, 'Solid Oak', '120cm x 60cm x 45cm', 'Natural Wood'),
('King Size Bed', 'Luxurious king-size bed frame with upholstered headboard', 899.99, 10, 2, 'Fabric, Wood', '200cm x 180cm', 'Beige'),
('Wardrobe 3-Door', 'Spacious 3-door wardrobe with mirror and hanging space', 649.99, 12, 2, 'MDF, Mirror', '180cm x 55cm x 200cm', 'White'),
('Dining Table Set', '6-seater dining table with matching chairs', 1099.99, 6, 3, 'Solid Wood', '180cm x 90cm x 75cm', 'Dark Walnut'),
('Office Desk', 'Modern office desk with cable management and storage', 399.99, 18, 4, 'MDF, Steel', '150cm x 75cm x 75cm', 'Black'),
('Ergonomic Chair', 'Fully adjustable ergonomic office chair for long hours', 299.99, 25, 4, 'Mesh, Steel', 'Adjustable', 'Black'),
('Garden Set', '4-piece outdoor garden furniture set with cushions', 549.99, 7, 5, 'Rattan, Aluminum', 'Set', 'Brown/Cream'),
('Bookshelf', '5-tier wooden bookshelf with adjustable shelves', 199.99, 30, 4, 'Solid Pine', '80cm x 30cm x 180cm', 'White');

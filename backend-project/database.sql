-- Run this in MySQL Workbench or phpMyAdmin

CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

-- Users table (for login)
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- Department table
CREATE TABLE IF NOT EXISTS Department (
  departmentCode VARCHAR(10) PRIMARY KEY,
  departmentName VARCHAR(100) NOT NULL,
  grossSalary DECIMAL(10,2) NOT NULL
);

-- Employee table
CREATE TABLE IF NOT EXISTS Employee (
  employeeNumber INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  position VARCHAR(100),
  address VARCHAR(200),
  telephone VARCHAR(20),
  gender VARCHAR(10),
  hiredDate DATE,
  departmentCode VARCHAR(10),
  FOREIGN KEY (departmentCode) REFERENCES Department(departmentCode)
);

-- Salary table
CREATE TABLE IF NOT EXISTS Salary (
  salaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber INT NOT NULL,
  grossSalary DECIMAL(10,2) NOT NULL,
  totalDeduction DECIMAL(10,2) NOT NULL,
  netSalary DECIMAL(10,2) NOT NULL,
  month VARCHAR(20) NOT NULL,
  FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
);

-- Insert departments
INSERT INTO Department (departmentCode, departmentName, grossSalary) VALUES
('CW',   'Carwash',            300000),
('ST',   'Stock',              200000),
('MC',   'Mechanic',           450000),
('ADMS', 'Administration Staff', 600000)
ON DUPLICATE KEY UPDATE departmentName=VALUES(departmentName);

-- Default admin user (password: admin123)
-- Run backend /api/auth/register to create your own, or use this:
INSERT INTO Users (username, password) VALUES
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.')
ON DUPLICATE KEY UPDATE username=username;
-- Note: default password above is "password" — change it after first login via register endpoint

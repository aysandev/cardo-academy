CREATE TABLE IF NOT EXISTS courses (id VARCHAR(100) PRIMARY KEY,title VARCHAR(300) NOT NULL,capacity INT UNSIGNED NOT NULL DEFAULT 25,remaining INT UNSIGNED NOT NULL DEFAULT 25,price_toman INT UNSIGNED NOT NULL DEFAULT 15000000) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS course_requests (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,full_name VARCHAR(200) NOT NULL,phone VARCHAR(50) NOT NULL,city VARCHAR(100),age INT,job VARCHAR(200),course_id VARCHAR(100),course_title VARCHAR(300) NOT NULL,course_group VARCHAR(200),request_type VARCHAR(40) NOT NULL DEFAULT 'technical',notes TEXT,organization_name VARCHAR(200),industry VARCHAR(200),participant_count INT,preferred_location VARCHAR(200),training_area VARCHAR(200),status ENUM('new','confirmed','cancelled') NOT NULL DEFAULT 'new',created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,INDEX ix_course_phone(course_id,phone,status)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO courses(id,title) VALUES
('faraji-01','رفتارشناسی حریق'),
('faraji-02','تکنیک نازل'),
('faraji-03','جستجو و حرکت در دود'),
('faraji-04','تهویه'),
('faraji-05','آبرسانی'),
('faraji-06','آتش‌نشان صنعتی'),
('faraji-07','بررسی علل حریق'),
('faraji-08','نردبان‌های دستی'),
('faraji-09','فرماندهی حوادث'),
('faraji-10','پمپ و اجزای آن'),
('faraji-11','دستگاه تنفسی'),
('faraji-12','کف و کف‌رسانی'),
('faraji-13','نجات در چاه'),
('faraji-14','کار با طناب');

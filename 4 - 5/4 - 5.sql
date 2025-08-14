create database appintouch;

use appintouch;

CREATE TABLE Customer (
    ID VARCHAR(10) PRIMARY KEY,
    Name VARCHAR(100),
    Email VARCHAR(100),
    CountryCode VARCHAR(5),
    Budget INT,
    Used INT
);

CREATE TABLE `Order` (
    ID VARCHAR(10) PRIMARY KEY,
    `Date` DATE,
    CustomerID VARCHAR(10),
    Amount INT,
    FOREIGN KEY (CustomerID) REFERENCES Customer(ID)
);

INSERT INTO Customer (ID, Name, Email, CountryCode, Budget, Used) VALUES
('C001', 'Will Peter', 'will.p@hotmail.com', 'TH', 1000000, 600000),
('C002', 'John Smith', 'john.smith@hotmail.com', 'EN', 2000000, 800000),
('C003', 'Jame Born', 'jame.born@hotmail.com', 'US', 3000000, 600000),
('C004', 'Charlie Angel', 'charlie.angel@hotmail.com', 'US', 4000000, 1000000),
('C005', 'Mickey Brown', 'mickey.b@hotmail.com', 'JP', 5000000, 1000000),
('C006', 'Jone Cena', 'john.c@hotmail.com', 'USA', 15000000, 50000);

INSERT INTO `Order` (ID, `Date`, CustomerID, Amount) VALUES
('O001', '2019-10-08', 'C002', 50000),
('O002', '2019-10-08', 'C002', 45000),
('O003', '2019-11-20', 'C003', 50000),
('O004', '2019-05-20', 'C004', 40000);


-- 4
select * 
from customer
where used > 500000 ;

-- 5
SELECT *
FROM customer c
LEFT JOIN `order` o 
ON o.CustomerID = c.ID; 
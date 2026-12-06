-- Active: 1786808158409@@127.0.0.1@3306@cineshow
CREATE TABLE Customer(
    UserId INT PRIMARY KEY AUTO_INCREMENT,

    FirstName VARCHAR(100) NOT NULL,
    MiddleName VARCHAR(100),
    LastName VARCHAR(100),

    DOB DATE,
    Gender ENUM('M', 'F', 'O'),
    PhoneNo VARCHAR(10),
    Password VARCHAR(255),

    Email VARCHAR(100),

    HouseNo VARCHAR(50),
    Street VARCHAR(50),
    Area VARCHAR(50),
    City VARCHAR(50),
    State VARCHAR(50),
    PinCode VARCHAR(10)
);
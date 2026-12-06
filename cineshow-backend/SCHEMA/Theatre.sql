CREATE TABLE Theatre(
    TheatreID INT PRIMARY KEY AUTO_INCREMENT,

    Name VARCHAR(50) NOT NULL,
    ContactNo VARCHAR(10),

    BuildingName VARCHAR(50),
    Street VARCHAR(50),
    Area VARCHAR(50),
    City VARCHAR(50),
    State VARCHAR(50),
    PinCode VARCHAR(50)
);

CREATE TABLE Admin (
    AdminID INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50),
    MiddleName VARCHAR(50),
    LastName VARCHAR(50),
    Role VARCHAR(30),
    Password VARCHAR(255),
    Email VARCHAR(100)
);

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

    HouseNo VARCHAR(10),
    Street VARCHAR(20),
    Area VARCHAR(20),
    City VARCHAR(20),
    State VARCHAR(20),
    PinCode VARCHAR(10)
);

CREATE TABLE Movie(
    MovieID INT PRIMARY KEY AUTO_INCREMENT,

    Title VARCHAR(50) NOT NULL,
    Poster VARCHAR(255),
    Language VARCHAR(20) NOT NULL,
    Genre VARCHAR(50),
    Duration INT NOT NULL,
    ReleaseDate DATE NOT NULL,

    IMDbRating DECIMAL(3,1)
        CHECK (IMDbRating >= 0.0 AND IMDbRating <= 10.0),

    Certificate ENUM(
        'U',
        'UA_7_PLUS',
        'UA_13_PLUS',
        'UA_16_PLUS',
        'A'
    ),

    Director VARCHAR(50),
    Description TEXT
);

CREATE TABLE MovieCast(
    MovieID INT,
    Actor VARCHAR(100),

    PRIMARY KEY (MovieID, Actor),

    FOREIGN KEY (MovieID)
        REFERENCES Movie(MovieID)
        ON DELETE CASCADE
);

CREATE TABLE Theatre(
    TheatreID INT PRIMARY KEY AUTO_INCREMENT,

    Name VARCHAR(50) NOT NULL,
    ContactNo VARCHAR(10),

    BuildingName VARCHAR(30),
    Street VARCHAR(20),
    Area VARCHAR(20),
    City VARCHAR(20),
    State VARCHAR(20),
    PinCode VARCHAR(10)
);

CREATE TABLE Screen(
    ScreenID INT PRIMARY KEY AUTO_INCREMENT,

    ScreenName VARCHAR(50) NOT NULL,

    SeatingCapacity INT NOT NULL
        CHECK (SeatingCapacity >= 0),

    TheatreID INT NOT NULL,

    FOREIGN KEY (TheatreID)
        REFERENCES Theatre(TheatreID)
        ON DELETE CASCADE
);

CREATE TABLE `Show`(
    ShowID INT PRIMARY KEY AUTO_INCREMENT,
    ShowDate DATE NOT NULL,
    ShowTime TIME NOT NULL,
    TicketPrice BIGINT NOT NULL,
    AvailableSeats INT NOT NULL,
    ShowStatus ENUM('SCHEDULED', 'ONGOING', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'SCHEDULED',
    ShowLanguage VARCHAR(50),
    ShowFormat ENUM(
        'TWO_D',
        'THREE_D',
        'IMAX',
        'IMAX_3D',
        'FOUR_DX'
    ) DEFAULT 'TWO_D',
    MovieID INT NOT NULL,
    ScreenID INT NOT NULL,
    FOREIGN KEY (MovieID) REFERENCES Movie(MovieID),
    FOREIGN KEY (ScreenID) REFERENCES Screen(ScreenID)
);

CREATE TABLE Seat(
    SeatID INT PRIMARY KEY AUTO_INCREMENT,

    RowNo VARCHAR(5) NOT NULL,
    SeatNo INT NOT NULL,

    ScreenID INT,

    FOREIGN KEY (ScreenID)
        REFERENCES Screen(ScreenID),

    CONSTRAINT uq_seat
        UNIQUE(ScreenID, RowNo, SeatNo)
);

CREATE TABLE ShowSeatAllocation (
    ShowID INT,
    SeatID INT,
    Status ENUM(
        'AVAILABLE',
        'BOOKED',
        'CANCELLED'
    ) NOT NULL DEFAULT 'AVAILABLE',

    PRIMARY KEY (ShowID, SeatID),

    FOREIGN KEY (ShowID) REFERENCES `Show`(ShowID),
    FOREIGN KEY (SeatID) REFERENCES Seat(SeatID)
);

CREATE TABLE Booking(
    BookingID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT NOT NULL,
    BookingDateTime TIMESTAMP,
    BookingStatus ENUM(
        'PENDING',
        'CONFIRMED',
        'FAILED',
        'CANCELLED'
    ) NOT NULL DEFAULT 'PENDING',
    TotalAmount BIGINT NOT NULL,
    TotalSeatsCount INT NOT NULL CHECK (TotalSeatsCount > 0),
    FOREIGN KEY (UserID) REFERENCES Customer(UserID)
);

CREATE TABLE BookedSeats (
    BookingID INT,
    ShowID INT,
    SeatID INT,

    PRIMARY KEY (BookingID, ShowID, SeatID),

    FOREIGN KEY (BookingID)
        REFERENCES Booking(BookingID),

    FOREIGN KEY (ShowID, SeatID)
        REFERENCES ShowSeatAllocation(ShowID, SeatID)
);

CREATE TABLE Payment(
    PaymentID INT PRIMARY KEY AUTO_INCREMENT,
    PaymentMethod ENUM(
    'CREDIT_CARD',
    'DEBIT_CARD',
    'UPI'
    ) NOT NULL,
    TransactionID VARCHAR(100) UNIQUE NOT NULL,
    PaymentAmount BIGINT NOT NULL,
    PaymentDateTime TIMESTAMP NOT NULL,
    PaymentStatus ENUM(
        'PENDING',
        'SUCCESS',
        'FAILED',
        'PROCESSING'
    ) NOT NULL  DEFAULT 'PENDING',
    BookingID INT NOT NULL,

    FOREIGN KEY (BookingID)
        REFERENCES Booking(BookingID)
);
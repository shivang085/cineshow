-- Active: 1786808158409@@127.0.0.1@3306@cineshow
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

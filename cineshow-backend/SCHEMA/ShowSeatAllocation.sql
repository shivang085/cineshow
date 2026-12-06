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

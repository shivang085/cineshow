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
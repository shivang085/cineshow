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

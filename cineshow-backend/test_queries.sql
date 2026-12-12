SHOW CREATE TABLE Customer;
SHOW CREATE TABLE Admin

ALTER TABLE Customer
MODIFY Email VARCHAR(100) NOT NULL,
ADD CONSTRAINT uk_customer_email UNIQUE (Email);

ALTER TABLE Admin
MODIFY Email VARCHAR(100) NOT NULL,
ADD CONSTRAINT uk_admin_email UNIQUE (Email);

SELECT t.TheatreID, t.name, s.ShowID, s.ShowDate, s.ShowTime, s.TicketPrice, 
s.AvailableSeats, s.ShowLanguage, s.ShowFormat
FROM `Show` s, Screen sc, Theatre t
WHERE s.MovieID = 2
AND s.ScreenID = sc.ScreenID
AND sc.TheatreID = t.TheatreID 
AND s.ShowStatus = 'SCHEDULED';


SELECT mc.Actor
FROM Movie m, MovieCast mc
WHERE m.MovieID = mc.MovieID
AND m.MovieID = 2

SELECT t.TheatreID, t.Name, t.ContactNo, t.BuildingName, t.Street, 
t.Area, t.City, t.State, t.PinCode 
FROM Theatre t
WHERE EXISTS (
    SELECT 1
    FROM `Show` s, Screen sc 
    WHERE s.ScreenID = sc.ScreenID
    AND sc.TheatreID = t.TheatreID
);

SELECT m.MovieID, m.Title, m.Poster, m.Genre, m.Certificate, 
m.Duration, m.IMDbRating,  s.ShowID, s.ShowDate, 
s.ShowTime, s.TicketPrice, s.AvailableSeats, s.ShowLanguage, s.ShowFormat
FROM `Show` s, Screen sc, Movie m
WHERE sc.TheatreID = 1
AND s.ScreenID = sc.ScreenID
AND s.MovieID = m.MovieID 
AND s.ShowStatus = 'SCHEDULED'
AND s.ShowDate = "2026-12-03";


INSERT INTO `Show` (`ShowDate`, `ShowTime`, `TicketPrice`, `AvailableSeats`, `ShowLanguage`, `ShowFormat`, `MovieID`, `ScreenID`)
VALUES ("2026-12-03", "18:00:00", 220, 180, "English", "TWO_D", 3, 1);

SHOW CREATE TABLE Theatre;

INSERT INTO `theatre` (
    `Name`,
    `ContactNo`,
    `BuildingName`,
    `Street`,
    `Area`,
    `City`,
    `State`,
    `PinCode`
) VALUES (?, ?, ?, ?, ?, ?, ?, ?);

INSERT INTO `Seat` (
    `ScreenID`,
    `RowNo`,
    `SeatNo`
) VALUES (1, "A", 5);

SELECT s.ShowTime, m.Duration
FROM `Show` s, Movie m 
WHERE s.`MovieID` = m.`MovieID`
AND s.`ScreenID` = 4
AND s.`ShowDate` = "2026-12-03";

-- Fetch Seat Layout by Show ID
SELECT m.MovieID, m.Title, m.Poster, m.Genre, m.Certificate, m.Duration,
t.`TheatreID`, t.`Name`, t.`City`,
s.ShowID, s.ShowDate, s.ShowTime, s.TicketPrice, s.AvailableSeats, s.ShowLanguage, s.ShowFormat,
ssa.`SeatID`, st.`RowNo`, st.`SeatNo`, ssa.`Status`
FROM `Show` s, Screen sc, Theatre t, Movie m, ShowSeatAllocation ssa, Seat st
WHERE s.`ScreenID` = sc.`ScreenID`
AND sc.`TheatreID` = t.`TheatreID`
AND s.`MovieID` = m.`MovieID`
AND s.`ShowID` = ssa.`ShowID`
AND ssa.`SeatID` = st.`SeatID`
AND s.`ShowID` = 9;

SELECT 1
FROM `Show` s
WHERE s.ShowID = 11
AND s.ShowStatus IN ("SCHEDULED", "ONGOING");

-- Book Seats
UPDATE showseatallocation ssa
SET ssa.`Status` = "BOOKED"
WHERE ssa.`ShowID` = 9
AND ssa.`Status` = "AVAILABLE"
AND ssa.`SeatID` IN (2,3,4,5);

-- Release Seats
UPDATE showseatallocation ssa
SET ssa.`Status` = "AVAILABLE"
WHERE ssa.`ShowID` = 9
AND ssa.`Status` = "BOOKED"
AND ssa.`SeatID` IN (2,3,4,5);

-- calculate total
SELECT TicketPrice FROM `Show` WHERE ShowID = 9

-- create Booking
INSERT INTO Booking(UserID, BookingDateTime, BookingStatus,
    TotalAmount, TotalSeatsCount)
VALUES (3, NOW(), 'PENDING', 1000, 4);

-- create Payment
INSERT INTO `Payment` (`PaymentMethod`, `TransactionID`, `PaymentAmount`,
    `PaymentDateTime`, `PaymentStatus`, `BookingID`) 
    VALUES ('UPI', 'MOCK123456', 1000, NOW(), 'SUCCESS', 1);

--confirm booking
UPDATE Booking
SET BookingStatus = "CONFIRMED"
WHERE BookingID = 1;

--create booked Seats
INSERT INTO BookedSeats(`BookingID`, `ShowID`, `SeatID`) 
VALUES (1, 9, 2), (1, 9, 3), (1, 9, 4), (1, 9, 5);


--Update Available Seats
UPDATE `Show`
SET `AvailableSeats` = (
    SELECT COUNT(*)
    FROM `ShowSeatAllocation`
    WHERE `Status` = "AVAILABLE"
    AND `ShowID` = 9
)
WHERE `ShowID` = 9;



SELECT DISTINCT m.MovieID, m.Title, m.Poster, m.Genre, m.Certificate, m.Duration
FROM Booking b, BookedSeats bs, `Show` s, Movie m
WHERE b.`BookingID` = 1
AND b.`BookingID` = bs.`BookingID`
AND bs.`ShowID` = s.`ShowID`
AND s.`MovieID` = m.`MovieID`;

SELECT DISTINCT t.TheatreID, t.Name, t.ContactNo, t.BuildingName, t.Street, t.Area, t.City, t.State, t.PinCode 
FROM Booking b, BookedSeats bs, `Show` s, Screen sc, Theatre t
WHERE b.`BookingID` = 1
AND b.`BookingID` = bs.`BookingID`
AND bs.`ShowID` = s.`ShowID`
AND s.`ScreenID` = sc.`ScreenID`
AND sc.`TheatreID` = t.`TheatreID`;

SELECT DISTINCT s.ShowID, s.ShowDate, s.ShowTime, s.TicketPrice, s.AvailableSeats, s.ShowLanguage, s.ShowFormat 
FROM Booking b, BookedSeats bs, `Show` s
WHERE b.`BookingID` = 1
AND b.`BookingID` = bs.`BookingID`
AND bs.`ShowID` = s.`ShowID`;

SELECT DISTINCT m.MovieID, m.Title, m.Poster, m.Genre, m.Certificate, m.Duration, 
t.TheatreID, t.Name, t.ContactNo, t.BuildingName, t.Street, t.Area, t.City, t.State, t.PinCode, 
s.ShowID, s.ShowDate, s.ShowTime, s.TicketPrice, s.AvailableSeats, s.ShowLanguage, s.ShowFormat, 
b.`BookingID`, b.`UserID`, b.`BookingDateTime`, b.`BookingStatus`, b.`TotalAmount`, b.`TotalSeatsCount`, 
p.`PaymentMethod`, p.`TransactionID`, p.`PaymentAmount`, p.`PaymentDateTime`, p.`PaymentStatus`
FROM Booking b, BookedSeats bs, `Show` s, Screen sc, Theatre t, Movie m, Payment p
WHERE b.`BookingID` = 1
AND b.`BookingID` = bs.`BookingID`
AND bs.`ShowID` = s.`ShowID`
AND s.`ScreenID` = sc.`ScreenID`
AND sc.`TheatreID` = t.`TheatreID`
AND s.`MovieID` = m.`MovieID`
AND p.`BookingID` = b.`BookingID`;

SELECT s.`SeatID`, s.`RowNo`, s.`SeatNo`
FROM BookedSeats bs, Seat s
WHERE bs.`SeatID` = s.`SeatID`
AND bs.`BookingID` = 1;


SELECT DISTINCT b.`BookingID`, b.`TotalSeatsCount`, b.`BookingStatus`, 
m.Title, m.Poster, 
t.Name, t.City, 
sc.`ScreenName`, 
s.ShowDate, s.ShowTime, s.ShowLanguage, s.ShowFormat
FROM Booking b, BookedSeats bs, `Show` s, Screen sc, Theatre t, Movie m
WHERE b.`UserID` = 3
AND b.`BookingID` = bs.`BookingID`
AND bs.`ShowID` = s.`ShowID`
AND s.`ScreenID` = sc.`ScreenID`
AND sc.`TheatreID` = t.`TheatreID`
AND s.`MovieID` = m.`MovieID`
ORDER BY s.`ShowDate` DESC, s.`ShowTime` DESC;


SELECT * 
FROM `Show` s
WHERE s.ScreenID = 4
AND s.showDate = "2026-12-03"
ORDER BY s.ShowTime ASC;

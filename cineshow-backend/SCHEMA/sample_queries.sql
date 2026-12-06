-- Active: 1787638972675@@quickshow-quickshow.b.aivencloud.com@26337@quickshow

-- Find recent movies summary (released/releasing within 30 days)
SELECT
MovieID,
Title,
Poster,
Genre,
IMDbRating
FROM Movie
WHERE ReleaseDate BETWEEN
    DATE_SUB(CURDATE(), INTERVAL 30 DAY)
    AND
    DATE_ADD(CURDATE(), INTERVAL 30 DAY)
ORDER BY ReleaseDate;

-- Find movie details by id
SELECT
    MovieID,
    Title,
    Poster,
    Language,
    Genre,
    Duration,
    ReleaseDate,
    IMDbRating,
    Certificate,
    Director,
    Description
FROM Movie
WHERE MovieID = 8;

-- 
SELECT
    t.TheatreID,
    t.Name AS TheatreName,
    sh.ShowID,
    m.Title AS MovieTitle,
    m.Language,
    sh.ShowDate,
    sh.ShowTime,
    sc.ScreenType,
    sh.AvailableSeats,
    sh.TicketPrice
FROM `Show` sh
JOIN Screen sc
    ON sh.ScreenID = sc.ScreenID
JOIN Theatre t
    ON sc.TheatreID = t.TheatreID
JOIN Movie m
    ON sh.MovieID = m.MovieID
WHERE sh.MovieID = 8
    AND sh.ShowStatus = 'SCHEDULED'
ORDER BY t.TheatreID, sh.ShowTime;

-- Find Seats by Show
SELECT
    s.SeatID,
    s.RowNo,
    s.SeatNo,
    ssa.Status

FROM ShowSeatAllocates ssa

JOIN Seat s
    ON ssa.ScreenID = s.ScreenID
    AND ssa.SeatID = s.SeatID

WHERE ssa.ShowID = 1

ORDER BY
    s.RowNo,
    s.SeatNo;



-- Find Theatres which have a show scheduled
SELECT
    t.TheatreID,
    t.Name,
    t.BuildingName,
    t.Street,
    t.Area,
    t.City,
    t.State,
    t.PinCode
FROM Theatre t
WHERE EXISTS (
    SELECT 1
    FROM Screen s
    JOIN `Show` sh
        ON sh.ScreenID = s.ScreenID
    WHERE s.TheatreID = t.TheatreID
        AND sh.ShowStatus = 'SCHEDULED'
);



SELECT DISTINCT
    b.BookingID,
    b.TotalAmount,
    b.TotalSeatsCount,
    b.BookingStatus,

    sh.ShowID,
    sh.ShowDate,
    sh.ShowTime,

    m.MovieID,
    m.Title AS MovieTitle,

    t.TheatreID,
    t.Name AS TheatreName,
    t.City,

    sc.ScreenID,
    sc.ScreenName,
    sc.ScreenType

FROM Booking b

JOIN BookedSeats bs
    ON b.BookingID = bs.BookingID

JOIN `Show` sh
    ON bs.ShowID = sh.ShowID

JOIN Movie m
    ON sh.MovieID = m.MovieID

JOIN Screen sc
    ON bs.ScreenID = sc.ScreenID

JOIN Theatre t
    ON sc.TheatreID = t.TheatreID

WHERE b.UserID = 2

ORDER BY b.BookingID DESC;
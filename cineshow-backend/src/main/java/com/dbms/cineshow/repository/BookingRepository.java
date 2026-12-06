package com.dbms.cineshow.repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.dto.booking.BookedSeatsInfo;
import com.dbms.cineshow.dto.booking.BookingFields;
import com.dbms.cineshow.dto.booking.CheckoutRequest;
import com.dbms.cineshow.exception.BookingFailedException;

@Repository 
public class BookingRepository {
    
    @Autowired 
    private JdbcTemplate jdbcTemplate;

    public void validateShow(Integer showId){
        String sql = """
            SELECT 1
            FROM `Show` s
            WHERE s.ShowID = ?
            AND s.ShowStatus IN ("SCHEDULED", "ONGOING")
        """;

        List<Integer> result = jdbcTemplate.query(sql, (rs, rowNo) -> rs.getInt("1"), showId);

        if(result.isEmpty()){
            throw new BookingFailedException("Show is invalid or not available for booking");
        }
    }

    public int claimSeats(CheckoutRequest request){

        StringBuilder seatsSql = new StringBuilder("(");
        for(Integer seatId : request.selectedSeats()){
            seatsSql.append(seatId + ",");
        }
        seatsSql.replace(seatsSql.length()-1, seatsSql.length(), ")");

        String sql = """
            UPDATE showseatallocation ssa
            SET ssa.`Status` = "BOOKED"
            WHERE ssa.`ShowID` = ?
            AND ssa.`Status` = "AVAILABLE"
            AND ssa.`SeatID` IN 
        """;
        sql = sql + seatsSql.toString();

        return jdbcTemplate.update(sql, request.showId());
    }

    public Long getTicketPrice(Integer showId){
        return jdbcTemplate.queryForObject("SELECT TicketPrice FROM `Show` WHERE ShowID = ?",
            (rs, rowNo) -> rs.getLong("TicketPrice"),
            showId
        );
    }

    public int releaseSeats(CheckoutRequest request){

        StringBuilder seatsSql = new StringBuilder("(");
        for(Integer seatId : request.selectedSeats()){
            seatsSql.append(seatId + ",");
        }
        seatsSql.replace(seatsSql.length()-1, seatsSql.length(), ")");

        String sql = """
            UPDATE showseatallocation ssa
            SET ssa.`Status` = "AVAILABLE"
            WHERE ssa.`ShowID` = ?
            AND ssa.`Status` = "BOOKED"
            AND ssa.`SeatID` IN ?
        """;
        sql = sql + seatsSql.toString();

        return jdbcTemplate.update(sql, request.showId());
    }

    public Integer createBooking(Integer customerId, Long totalAmount, Integer totalSeatCount) {

        String sql = """
            INSERT INTO Booking(UserID, BookingDateTime, BookingStatus,
                TotalAmount, TotalSeatsCount)
            VALUES (?, NOW(), 'PENDING', ?, ?)
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {

            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setInt(1, customerId);
            ps.setLong(2, totalAmount);
            ps.setInt(3, totalSeatCount);
            return ps;

        }, keyHolder);

        if (keyHolder.getKey() == null) {
            throw new BookingFailedException( "BookingID was not generated");
        }
        return keyHolder.getKey().intValue();
    }

    public void failBooking(Integer bookingId){
        String sql = """
            UPDATE Booking
            SET BookingStatus = "FAILED"
            WHERE BookingID = ?
        """;

        Integer rows = jdbcTemplate.update(sql, bookingId);
        if((rows == null) || rows != 1){
            System.out.println("Booking Status cannot be set to FAILED.");
        }
    }

    public void confirmBooking(Integer bookingId){
        String sql = """
            UPDATE Booking
            SET BookingStatus = "CONFIRMED"
            WHERE BookingID = ?
        """;

        Integer rows = jdbcTemplate.update(sql, bookingId);

        if((rows == null) || rows != 1){
            System.out.println("Booking Status cannot be set to CONFIRMED.");
        }
    }

    public Integer createBookedSeats(Integer bookingId, Integer showId, List<Integer> seats){
        String sql = """
            INSERT INTO BookedSeats(`BookingID`, `ShowID`, `SeatID`)
            VALUES(?, ?, ?)
        """;

        int updated = 0;
        for(Integer seatId : seats){
            int upd = jdbcTemplate.update(sql, bookingId, showId, seatId);
            updated += upd;
        }
        if(updated != seats.size()){
            System.out.println("Failed to create booked seats");
        }

        return updated;
    }

    public BookingFields getBookingFields(Integer bookingId){
        String sql = """
            SELECT DISTINCT m.MovieID, m.Title, m.Poster, m.Genre, m.Certificate, m.Duration, 
            t.TheatreID, t.Name, t.ContactNo, t.BuildingName, t.Street, t.Area, t.City, t.State, t.PinCode,
            sc.`ScreenName`,  
            s.ShowID, s.ShowDate, s.ShowTime, s.TicketPrice, s.AvailableSeats, s.ShowLanguage, s.ShowFormat, 
            b.`BookingID`, b.`UserID`, b.`BookingDateTime`, b.`BookingStatus`, b.`TotalAmount`, b.`TotalSeatsCount`, 
            p.`PaymentMethod`, p.`TransactionID`, p.`PaymentAmount`, p.`PaymentDateTime`, p.`PaymentStatus`
            FROM Booking b, BookedSeats bs, `Show` s, Screen sc, Theatre t, Movie m, Payment p
            WHERE b.`BookingID` = ?
            AND b.`BookingID` = bs.`BookingID`
            AND bs.`ShowID` = s.`ShowID`
            AND s.`ScreenID` = sc.`ScreenID`
            AND sc.`TheatreID` = t.`TheatreID`
            AND s.`MovieID` = m.`MovieID`
            AND p.`BookingID` = b.`BookingID`
        """;

        return jdbcTemplate.queryForObject(sql, new DataClassRowMapper<>(BookingFields.class), bookingId);
    }

    //get booked seats
    public List<BookedSeatsInfo> getBookedSeats(Integer bookingId){
        String sql = """
            SELECT s.`SeatID`, s.`RowNo`, s.`SeatNo`
            FROM BookedSeats bs, Seat s
            WHERE bs.`SeatID` = s.`SeatID`
            AND bs.`BookingID` = ?
        """;

        return jdbcTemplate.query(sql, new DataClassRowMapper<>(BookedSeatsInfo.class), bookingId);
    }
    




}

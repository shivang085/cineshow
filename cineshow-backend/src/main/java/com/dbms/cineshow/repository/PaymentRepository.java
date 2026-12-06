package com.dbms.cineshow.repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.Timestamp;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.exception.BookingFailedException;
import com.dbms.cineshow.jdbcModels.PaymentRecord;

@Repository 
public class PaymentRepository {
    
    @Autowired 
    private JdbcTemplate jdbcTemplate;

    public Integer createPayment(PaymentRecord p){
        String sql = """
            INSERT INTO `Payment` (`PaymentMethod`, `TransactionID`, `PaymentAmount`,
                `PaymentDateTime`, `PaymentStatus`, `BookingID`) 
            VALUES (?, ?, ?, ?, ?, ?);
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {

            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, p.paymentMethod() != null ? p.paymentMethod().name() : null);
            ps.setString(2, p.transactionId());
            ps.setLong(3, p.paymentAmount());
            ps.setTimestamp(4, p.paymentDateTime() != null ? Timestamp.valueOf(p.paymentDateTime()) : null);
            ps.setString(5, p.paymentStatus() != null ? p.paymentStatus().name() : null);
            ps.setInt(6, p.bookingId());
            return ps;

        }, keyHolder);

        if (keyHolder.getKey() == null) {
            throw new BookingFailedException( "Failed Payment ID was not generated");
        }
        return keyHolder.getKey().intValue();
    }


}

package com.dbms.cineshow.repository;

import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.dto.booking.BookingListItem;
import com.dbms.cineshow.jdbcModels.CustomerRecord;
import com.dbms.cineshow.jpaModels.Customer;

@Repository 
public class CustomerRepository {
    
    @Autowired 
    private JdbcTemplate jdbcTemplate;

    public Customer findCustomerByEmail(String email){
        String sql = """
            SELECT *
            FROM Customer
            WHERE Email = ?
        """;

        List<Customer> customers = jdbcTemplate.query(
            sql,
            new BeanPropertyRowMapper<>(Customer.class),
            email
        );

        return customers.isEmpty() ? null : customers.get(0);
    }

    public Customer save(Customer customer){
        String sql = """
            INSERT INTO Customer (FirstName, MiddleName, LastName, DOB, Gender,
            PhoneNo, Password, Email, HouseNo, Street, Area, City, State, Pincode)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, customer.getFirstName());
            ps.setString(2, customer.getMiddleName());
            ps.setString(3, customer.getLastName());
            ps.setDate(4, customer.getDob()==null ? null : Date.valueOf(customer.getDob()));
            ps.setString(5, customer.getGender()==null ? null : customer.getGender().name());
            ps.setString(6, customer.getPhoneNo());
            ps.setString(7, customer.getPassword());
            ps.setString(8, customer.getEmail());
            ps.setString(9, customer.getHouseNo());
            ps.setString(10, customer.getStreet());
            ps.setString(11, customer.getArea());
            ps.setString(12, customer.getCity());
            ps.setString(13, customer.getState());
            ps.setString(14, customer.getPinCode());
            return ps;
        }, keyHolder);

        if(keyHolder.getKey()!=null){
            customer.setUserId(keyHolder.getKey().intValue());
        }

        return customer;

    }

    public CustomerRecord getProfileDetails(Integer customerId){
        String sql = """
            SELECT *
            FROM Customer
            WHERE UserID = ?
        """;

        CustomerRecord rec = jdbcTemplate.queryForObject(sql, new DataClassRowMapper<>(CustomerRecord.class), customerId);
        return rec.withPassword(null);
    }

    public List<BookingListItem> getMyBookings(Integer customerId){
        String sql = """
            SELECT DISTINCT b.`BookingID`, b.`TotalSeatsCount`, b.`BookingStatus`, 
            m.Title, m.Poster, 
            t.Name, t.City, 
            sc.`ScreenName`, 
            s.ShowDate, s.ShowTime, s.ShowLanguage, s.ShowFormat
            FROM Booking b, BookedSeats bs, `Show` s, Screen sc, Theatre t, Movie m
            WHERE b.`UserID` = ?
            AND b.`BookingID` = bs.`BookingID`
            AND bs.`ShowID` = s.`ShowID`
            AND s.`ScreenID` = sc.`ScreenID`
            AND sc.`TheatreID` = t.`TheatreID`
            AND s.`MovieID` = m.`MovieID`
            ORDER BY s.`ShowDate` DESC, s.`ShowTime` DESC
        """;

        return jdbcTemplate.query(sql, new DataClassRowMapper<>(BookingListItem.class), customerId);
    } 
}

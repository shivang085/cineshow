package com.dbms.cineshow.repository;

import java.sql.Statement;
import java.sql.PreparedStatement;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.exception.CreationFailedException;
import com.dbms.cineshow.exception.ResourceNotFoundException;
import com.dbms.cineshow.jdbcModels.TheatreRecord;
import com.dbms.cineshow.jpaModels.Theatre;

@Repository 
public class TheatreRepository {

    @Autowired 
    private JdbcTemplate jdbcTemplate;

    public List<Theatre> getTheatresByCity(String city){
        String sql = """
            SELECT t.TheatreID, t.Name, t.ContactNo, t.BuildingName, t.Street, 
            t.Area, t.City, t.State, t.PinCode 
            FROM Theatre t
            WHERE EXISTS (
                SELECT 1
                FROM `Show` s, Screen sc 
                WHERE s.ScreenID = sc.ScreenID
                AND sc.TheatreID = t.TheatreID
            ) 
        """;

        if(city != null){
            String additional = """
                AND t.City = ?
            """;
            sql = sql + additional;

            // System.out.println("Executed SQL : \n" + sql);

            return jdbcTemplate.query(sql,
                new BeanPropertyRowMapper<>(Theatre.class),
                city
            );
        }
        else {

            return jdbcTemplate.query(sql,
                new BeanPropertyRowMapper<>(Theatre.class)
            );
        }
    }

    public Theatre getTheatreDetails(Integer theatreId){
        String sql = """
            SELECT * 
            FROM Theatre
            WHERE TheatreID = ?
        """;

        List<Theatre> theatres = jdbcTemplate.query(sql,
            new BeanPropertyRowMapper<>(Theatre.class),
            theatreId
        );

        if(theatres.isEmpty()){
            throw new ResourceNotFoundException("Theatre does not exist. ID : " + theatreId);
        }

        return theatres.get(0);

    }

    public TheatreRecord save(TheatreRecord t){
        String sql = """
            INSERT INTO `theatre` (
            `Name`, `ContactNo`, `BuildingName`, `Street`,
            `Area`, `City`, `State`, `PinCode`
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """;

        KeyHolder keyholder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, t.name());
            ps.setString(2, t.contactNo());
            ps.setString(3, t.buildingName());
            ps.setString(4, t.street());
            ps.setString(5, t.area());
            ps.setString(6, t.city());
            ps.setString(7, t.state());
            ps.setString(8, t.pinCode());
            return ps;
        }, keyholder);

        if(keyholder.getKey() != null){
            return t.withTheatreId(keyholder.getKey().intValue());
        }
        else throw new CreationFailedException("Theatre creation failed.");
    }

    public List<TheatreRecord> getAllTheatres(String city){
        String sql = """
            SELECT t.TheatreID, t.Name, t.ContactNo, t.BuildingName, t.Street, 
            t.Area, t.City, t.State, t.PinCode 
            FROM Theatre t
        """;

        if(city != null){
            String additional = """
                WHERE t.City = ?
            """;
            sql = sql + additional;

            // System.out.println("Executed SQL : \n" + sql);

            return jdbcTemplate.query(sql,
                new DataClassRowMapper<>(TheatreRecord.class),
                city
            );
        }
        else {

            return jdbcTemplate.query(sql,
                new DataClassRowMapper<>(TheatreRecord.class)
            );
        }        

    }

}

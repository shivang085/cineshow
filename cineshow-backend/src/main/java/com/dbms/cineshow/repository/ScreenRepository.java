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

import com.dbms.cineshow.exception.CreationFailedException;
import com.dbms.cineshow.jdbcModels.ScreenRecord;

@Repository 
public class ScreenRepository {
    
    @Autowired 
    private JdbcTemplate jdbcTemplate;


    public ScreenRecord save(ScreenRecord screen){

        String sql = """
            INSERT INTO Screen(ScreenName, SeatingCapacity, TheatreID)
            VALUES (?, ?, ?)
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, screen.screenName());
            ps.setInt(2, screen.seatingCapacity());
            ps.setInt(3, screen.theatreId());
            return ps;
        }, keyHolder);

        if(keyHolder.getKey() != null){
            return screen.withScreenId(keyHolder.getKey().intValue()); 
        }
        else throw new CreationFailedException("Screen creation failed.");

    }

    public List<ScreenRecord> getScreensByTheatre(Integer theatreId){
        String sql = """
            SELECT sc.`ScreenID`, sc.`ScreenName`, sc.`SeatingCapacity`, sc.`TheatreID` 
            FROM `Screen` sc
            WHERE sc.`TheatreID` = ?
        """;

        return jdbcTemplate.query(sql, new DataClassRowMapper<>(ScreenRecord.class) ,theatreId);
    }
}

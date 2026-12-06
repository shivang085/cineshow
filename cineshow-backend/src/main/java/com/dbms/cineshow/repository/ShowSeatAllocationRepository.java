package com.dbms.cineshow.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.exception.CreationFailedException;
import com.dbms.cineshow.jdbcModels.SeatRecord;

@Repository 
public class ShowSeatAllocationRepository {
    
    @Autowired 
    private JdbcTemplate jdbcTemplate;

    public void createAllocation(Integer showId, List<SeatRecord> seats){
        

        for(SeatRecord seat : seats){
            String sql = """
                INSERT INTO ShowSeatAllocation(ShowID, SeatID)
                VALUES(?, ?)
            """;

            try {
                jdbcTemplate.update(sql, showId, seat.seatId());
            } catch (Exception e) {
                throw new CreationFailedException("Show Seat Allocation creation failed at SeatID : " + seat.seatId());
            }
        }
    }

    public void updateAvailableSeats(Integer showId){
        String sql = """
            UPDATE `Show`
            SET `AvailableSeats` = (
                SELECT COUNT(*)
                FROM `ShowSeatAllocation`
                WHERE `Status` = "AVAILABLE"
                AND `ShowID` = ?
            )
            WHERE `ShowID` = ?;
        """;

        int rows = jdbcTemplate.update(sql, showId, showId);
        if(rows != 1){
            System.out.println("Available Seats cannot be updated.");
        }
    }

}

package com.dbms.cineshow.repository;

import java.sql.Date;
import java.sql.Time;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.dto.admin.SeatRowCount;
import com.dbms.cineshow.dto.seatLayout.MovieSummary;
import com.dbms.cineshow.dto.seatLayout.SeatInfo;
import com.dbms.cineshow.dto.seatLayout.SeatLayout;
import com.dbms.cineshow.dto.show.ShowInfo;
import com.dbms.cineshow.exception.CreationFailedException;
import com.dbms.cineshow.exception.ResourceNotFoundException;
import com.dbms.cineshow.jdbcModels.SeatRecord;
import com.dbms.cineshow.jdbcModels.TheatreRecord;

@Repository
public class SeatRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public SeatLayout getSeatLayout(Integer showId) {
        String sql = """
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
            AND s.`ShowID` = ?
        """;

        List<SeatLayout> seatLayouts =  jdbcTemplate.query(sql, rs -> {
            MovieSummary movie = null;
            TheatreRecord theatre = null;
            ShowInfo show = null;
            List<SeatInfo> seats = new ArrayList<>();

            boolean set = false;

            while(rs.next()){
                if(!set){
                    movie = new MovieSummary(
                        rs.getInt("MovieID"),
                        rs.getString("Title"),
                        rs.getString("Poster"),
                        rs.getString("Genre"),
                        rs.getString("Certificate"),
                        rs.getInt("Duration")
                    );

                    theatre = new TheatreRecord(
                        rs.getInt("TheatreID"),
                        rs.getString("Name"),
                        null,
                        null,
                        null,
                        null,
                        rs.getString("City"),
                        null,
                        null
                    );

                    Date showDate = rs.getDate("ShowDate");
                    Time showTime = rs.getTime("ShowTime");
                    show = new ShowInfo(
                        rs.getInt("ShowID"),
                        showDate != null ? showDate.toLocalDate() : null,
                        showTime != null ? showTime.toLocalTime() : null,
                        rs.getLong("TicketPrice"),
                        rs.getInt("AvailableSeats"),
                        rs.getString("ShowLanguage"),
                        rs.getString("ShowFormat")
                    );

                    set = true;
                }

                seats.add(new SeatInfo(
                    rs.getInt("SeatID"),
                    rs.getString("RowNo"),
                    rs.getInt("SeatNo"),
                    rs.getString("Status")
                ));
            }

            List<SeatLayout> seatLays = new ArrayList<>();

            seatLays.add(new SeatLayout(
                movie,
                theatre,
                show,
                seats
            ));
            return seatLays;
        }, showId);

        if(seatLayouts.isEmpty()){
            throw new ResourceNotFoundException("Seat layout not found for the show : "+ showId);
        }
        return seatLayouts.get(0);
    }

    public Integer save(Integer screenId, SeatRowCount seat) {
        String sql = """
                    INSERT INTO `seat` (`RowNo`, `SeatNo`, `ScreenID`)
                    VALUES (?, ?, ?);
                """;

        Integer seatsCreated = 0;

        for (int i = 1; i <= seat.seatCount(); i++) {
            try {
                jdbcTemplate.update(sql,
                        seat.rowLabel(), i, screenId);
                seatsCreated++;

            } catch (Exception e) {
                throw new CreationFailedException(
                        "Seat creation failed. ScreenId : " + screenId + " Row :" + seat.rowLabel() + " SeatNo : " + i);
            }
        }

        return seatsCreated;
    }

    public List<SeatRecord> getSeatsByScreen(Integer screenId) {
        String sql = """
                    SELECT *
                    FROM Seat
                    WHERE ScreenID = ?
                """;

        return jdbcTemplate.query(sql,
                new DataClassRowMapper<>(SeatRecord.class),
                screenId);
    }

}

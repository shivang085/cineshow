package com.dbms.cineshow.repository;

import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.Time;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.dto.show.MovieGroupedShows;
import com.dbms.cineshow.dto.show.ShowInfo;
import com.dbms.cineshow.dto.show.TheatreGroupedShows;
import com.dbms.cineshow.exception.CreationFailedException;
import com.dbms.cineshow.jdbcModels.ShowRecord;

@Repository 
public class ShowRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public List<TheatreGroupedShows> getShowsByMovie(Integer movieId, LocalDate date) {
        String sql = """
            SELECT t.TheatreID, t.name, s.ShowID, s.ShowDate, s.ShowTime, s.TicketPrice,
            s.AvailableSeats, s.ShowLanguage, s.ShowFormat
            FROM `Show` s, Screen sc, Theatre t
            WHERE s.MovieID = ?
            AND s.ScreenID = sc.ScreenID
            AND sc.TheatreID = t.TheatreID
            AND s.ShowStatus = 'SCHEDULED'
            AND s.ShowDate = ?
            ORDER BY s.ShowTime
        """;

        return jdbcTemplate.query(sql, rs -> {
            Map<Integer, TheatreGroupedShows> theatreMap = new LinkedHashMap<>();

            while(rs.next()){

                Integer tid = rs.getInt("TheatreID");
                TheatreGroupedShows group;
                if(theatreMap.containsKey(tid)){
                    group = theatreMap.get(tid);
                }
                else {
                    theatreMap.put(tid, new TheatreGroupedShows(
                        tid,
                        rs.getString("name"),
                        new ArrayList<>()
                    ));

                    group = theatreMap.get(tid);
                }

                ShowInfo show = new ShowInfo(
                    rs.getInt("ShowID"),
                    rs.getDate("ShowDate").toLocalDate(),
                    rs.getTime("ShowTime").toLocalTime(),
                    rs.getLong("TicketPrice"),
                    rs.getInt("AvailableSeats"),
                    rs.getString("ShowLanguage"),
                    rs.getString("ShowFormat")
                );

                group.shows().add(show);
            }

            return new ArrayList<>(theatreMap.values());

        }, movieId, Date.valueOf(date));

    }

    public List<MovieGroupedShows> getShowsByTheatre(Integer theatreId, LocalDate date){
        String sql = """
            SELECT m.MovieID, m.Title, m.Poster, m.Genre, m.Certificate, 
            m.Duration, m.IMDbRating,  s.ShowID, s.ShowDate, 
            s.ShowTime, s.TicketPrice, s.AvailableSeats, s.ShowLanguage, s.ShowFormat
            FROM `Show` s, Screen sc, Movie m
            WHERE sc.TheatreID = ?
            AND s.ScreenID = sc.ScreenID
            AND s.MovieID = m.MovieID 
            AND s.ShowStatus = 'SCHEDULED'
            AND s.ShowDate = ?
        """;

        return jdbcTemplate.query(sql, rs -> {

            Map<Integer, MovieGroupedShows> movieMap = new LinkedHashMap<>();

            while(rs.next()){

                Integer movieId = rs.getInt("MovieId");

                if(!movieMap.containsKey(movieId)){
                    movieMap.put(movieId, new MovieGroupedShows(
                        movieId,
                        rs.getString("Title"),
                        rs.getString("Poster"),
                        rs.getString("Genre"),
                        rs.getString("Certificate"),
                        rs.getInt("Duration"),
                        rs.getBigDecimal("IMDbRating"),
                        new ArrayList<>()
                    ));
                }

                ShowInfo show = new ShowInfo(
                    rs.getInt("ShowID"),
                    rs.getDate("ShowDate").toLocalDate(),
                    rs.getTime("ShowTime").toLocalTime(),
                    rs.getLong("TicketPrice"),
                    rs.getInt("AvailableSeats"),
                    rs.getString("ShowLanguage"),
                    rs.getString("ShowFormat")
                );

                movieMap.get(movieId).shows().add(show);

            }

            return new ArrayList<>(movieMap.values());
        }, theatreId, Date.valueOf(date));
    }

    public ShowRecord save(ShowRecord s){
        String sql = """
            INSERT INTO `Show` (
                `ShowDate`, `ShowTime`, `TicketPrice`, `AvailableSeats`, `ShowStatus`,
                `ShowLanguage`, `ShowFormat`, `MovieID`, `ScreenID`
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setDate(1, Date.valueOf(s.showDate()));
            ps.setTime(2, Time.valueOf(s.showTime()));
            ps.setLong(3, s.ticketPrice());
            ps.setInt(4, s.availableSeats());
            ps.setString(5, s.showStatus() != null ? s.showStatus().name() : null);
            ps.setString(6, s.showLanguage());
            ps.setString(7, s.showFormat() != null ? s.showFormat().name() : null);
            ps.setInt(8, s.movieId());
            ps.setInt(9, s.screenId());
            return ps;
        }, keyHolder);

        if(keyHolder.getKey()!=null){
            return s.withShowId(keyHolder.getKey().intValue());
        }

        throw new CreationFailedException("Show creation failed.");
    }

    public boolean checkConflict(ShowRecord show){
        String sql = """
            SELECT s.ShowTime, m.Duration
            FROM `Show` s, Movie m 
            WHERE s.`MovieID` = m.`MovieID`
            AND s.`ScreenID` = ?
            AND s.`ShowDate` = ?
        """;

        Map<LocalTime, Integer> showTimes = new LinkedHashMap<>();

        jdbcTemplate.query(sql, rs -> {
            while(rs.next()){
                showTimes.put(rs.getTime("ShowTime").toLocalTime(), rs.getInt("Duration"));
            }
            return new ArrayList<>();
        }, show.screenId(), show.showDate());

        String sql2 = """
            SELECT Duration
            FROM Movie m
            WHERE m.MovieID = ?
        """;

        Integer duration = jdbcTemplate.queryForObject(sql2, (rs, rowNum) -> rs.getInt("Duration"), show.movieId());

        LocalTime start = show.showTime();
        Integer s1 = start.getHour()*60 + start.getMinute();
        Integer e1 = s1 + duration + 30;

        for(Entry<LocalTime, Integer > e : showTimes.entrySet()){
            LocalTime st = e.getKey();
            Integer s2 = st.getHour()*60 + st.getMinute();
            Integer e2 = s2 + e.getValue() + 30;

            if(s2 < (e1) && s1 < (e2)) return true; 
        }

        return false;
    } 

    public List<ShowRecord> getShowsByScreen(Integer screenId, LocalDate date){
        String sql = """
            SELECT s.`ShowID`, s.`ShowDate`, s.`ShowTime`, s.`TicketPrice`, s.`AvailableSeats`, s.`ShowStatus`, s.`ShowLanguage`, s.`ShowFormat`, s.`MovieID`, s.`ScreenID`
            FROM `Show` s
            WHERE s.ScreenID = ?
            AND s.ShowDate = ?
            ORDER BY s.ShowTime ASC
        """;

        return jdbcTemplate.query(sql, new DataClassRowMapper<>(ShowRecord.class), screenId, Date.valueOf(date));
    }


}

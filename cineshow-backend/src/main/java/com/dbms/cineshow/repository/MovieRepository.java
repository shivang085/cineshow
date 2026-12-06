package com.dbms.cineshow.repository;

import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import org.springframework.jdbc.core.DataClassRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.dto.movie.CastMember;
import com.dbms.cineshow.dto.movie.MovieDetails;
import com.dbms.cineshow.dto.movie.MovieListItem;
import com.dbms.cineshow.exception.ResourceNotFoundException;
import com.dbms.cineshow.jpaModels.Movie;

@Repository
public class MovieRepository {

    private final JdbcTemplate jdbcTemplate;

    public MovieRepository(JdbcTemplate jdbcTemplate){
        this.jdbcTemplate = jdbcTemplate;
    }
    
    public List<MovieListItem> getNowShowing(){
        String sql = """
            SELECT m.MovieID,
            m.Title,
            m.Poster, 
            m.Genre, 
            m.ReleaseDate, 
            m.IMDbRating,
            m.Certificate
            FROM Movie m
            WHERE EXISTS (
                SELECT 1
                FROM `Show` s
                WHERE s.MovieID = m.MovieID
            )
        """;

        return jdbcTemplate.query(sql, new DataClassRowMapper<>(MovieListItem.class));
    }

    public List<MovieListItem> getUpcoming(){
        String sql = """
            SELECT m.MovieID,
            m.Title,
            m.Poster, 
            m.Genre, 
            m.ReleaseDate, 
            m.IMDbRating,
            m.Certificate
            FROM Movie m
            WHERE NOT EXISTS (
                SELECT 1
                FROM `Show` s
                WHERE s.MovieID = m.MovieID
            )
            AND m.ReleaseDate >= CURDATE()
            ORDER BY m.ReleaseDate
        """;

        return jdbcTemplate.query(sql, new DataClassRowMapper<>(MovieListItem.class));
    }

    public List<MovieListItem> getMovies(){
        String sql = """
            SELECT m.MovieID,
            m.Title,
            m.Poster, 
            m.Genre, 
            m.ReleaseDate, 
            m.IMDbRating,
            m.Certificate
            FROM Movie m
            WHERE NOT EXISTS (
                SELECT 1
                FROM `Show` s
                WHERE s.MovieID = m.MovieID
            )
            AND m.ReleaseDate < CURDATE()
            ORDER BY m.ReleaseDate DESC
        """;
        List<MovieListItem> movies = new ArrayList<>();
        movies.addAll(getNowShowing());
        movies.addAll(getUpcoming());
        movies.addAll(jdbcTemplate.query(sql, new DataClassRowMapper<>(MovieListItem.class)));
        return movies;
    }

    public MovieDetails getMovieDetails(Integer movieId){
        String sql = """
            SELECT *
            FROM Movie m
            WHERE m.movieId = ?
        """;

        List<MovieDetails> movies = jdbcTemplate.query(sql,
            new DataClassRowMapper<>(MovieDetails.class),
            movieId
        );

        if(movies.isEmpty()){
            throw new ResourceNotFoundException("Movie Does Not Exist. Id : " + movieId);
        }

        return movies.get(0);
    }

    public Movie saveMovie(Movie m){
        String sql = """
            INSERT INTO Movie(Title, Poster, Language, Genre, Duration, ReleaseDate, IMDbRating, Certificate, Director, Description)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, m.getTitle());
            ps.setString(2, m.getPoster());
            ps.setString(3, m.getLanguage());
            ps.setString(4, m.getGenre());
            ps.setInt(5, m.getDuration());
            ps.setDate(6, Date.valueOf(m.getReleaseDate()) );
            ps.setBigDecimal(7, m.getImdbRating());
            ps.setString(8, (m.getCertificate()!=null)?m.getCertificate().name():null);
            ps.setString(9, m.getDirector());
            ps.setString(10, m.getDescription());
            return ps;
        }, keyHolder);

        if(keyHolder.getKey() != null){
            m.setMovieId(keyHolder.getKey().intValue());
        }
        return m;
    }

    public List<CastMember> getMovieCast(Integer movieId){
        String sql = """
            SELECT mc.Actor
            FROM Movie m, MovieCast mc
            WHERE m.MovieID = mc.MovieID
            AND m.MovieID = ?
        """;

        return jdbcTemplate.query(sql,
            new DataClassRowMapper<>(CastMember.class),
            movieId
        );
    }
}

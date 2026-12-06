package com.dbms.cineshow.jdbcModels;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.dbms.cineshow.jdbcModels.enums.Certificate;

public record MovieRecord(
    Integer movieId,
    String title,
    String poster,
    String language,
    String genre,
    Integer duration,
    LocalDate releaseDate,
    BigDecimal imdbRating,
    Certificate certificate,
    String director,
    String description
) {}
package com.dbms.cineshow.dto.movie;

import java.math.BigDecimal;
import java.time.LocalDate;

public record MovieDetails (
    Integer movieId,
    String title,
    String poster,
    String language,
    String genre,
    Integer duration,
    LocalDate releaseDate,
    BigDecimal imdbRating,
    String certificate,
    String director,
    String description
){}

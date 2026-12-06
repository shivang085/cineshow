package com.dbms.cineshow.dto.movie;

import java.math.BigDecimal;
import java.time.LocalDate;

public record MovieListItem (
    Integer movieId,
    String title,
    String poster,
    String genre,
    LocalDate releaseDate,
    BigDecimal imdbRating,
    String certificate
){}

package com.dbms.cineshow.dto.show;

import java.math.BigDecimal;
import java.util.List;

public record MovieGroupedShows (
    Integer movieId,
    String title,
    String poster,
    String genre,
    String certificate,
    Integer duration,
    BigDecimal imdbRating,
    List<ShowInfo> shows
){}

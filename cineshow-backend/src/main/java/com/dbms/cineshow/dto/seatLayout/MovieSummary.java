package com.dbms.cineshow.dto.seatLayout;

public record MovieSummary (
    Integer movieId,
    String title,
    String poster,
    String genre,
    String certificate,
    Integer duration
){}

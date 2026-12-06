package com.dbms.cineshow.jdbcModels;

public record BookedSeatsRecord(
    Integer bookingId,
    Integer showId,
    Integer seatId
) {}
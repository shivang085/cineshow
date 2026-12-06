package com.dbms.cineshow.dto.booking;

public record BookedSeatsInfo (
    Integer seatId,
    String rowNo,
    Integer seatNo
){}

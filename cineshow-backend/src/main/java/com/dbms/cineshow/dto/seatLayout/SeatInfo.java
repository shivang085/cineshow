package com.dbms.cineshow.dto.seatLayout;

public record SeatInfo (
    Integer seatId,
    String rowNo,
    Integer seatNo,
    String status
){}
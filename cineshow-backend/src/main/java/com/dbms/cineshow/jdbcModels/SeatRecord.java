package com.dbms.cineshow.jdbcModels;

import lombok.With;

@With 
public record SeatRecord(
    Integer seatId,
    String rowNo,
    Integer seatNo,
    Integer screenId
) {}
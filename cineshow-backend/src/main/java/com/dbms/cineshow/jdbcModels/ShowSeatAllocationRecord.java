package com.dbms.cineshow.jdbcModels;

import com.dbms.cineshow.jdbcModels.enums.SeatAllocationStatus;

public record ShowSeatAllocationRecord(
    Integer showId,
    Integer seatId,
    SeatAllocationStatus status
) {}
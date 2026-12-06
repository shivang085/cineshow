package com.dbms.cineshow.dto.admin;

import lombok.With;

@With 
public record SeatRowCount(
    
    String rowLabel,
    Integer seatCount
){}

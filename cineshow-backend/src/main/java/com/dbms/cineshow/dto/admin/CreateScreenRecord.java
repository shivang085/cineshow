package com.dbms.cineshow.dto.admin;

import java.util.List;

import com.dbms.cineshow.jdbcModels.ScreenRecord;

import lombok.With;

@With 
public record CreateScreenRecord (
    ScreenRecord screen,
    List<SeatRowCount> seats
){}

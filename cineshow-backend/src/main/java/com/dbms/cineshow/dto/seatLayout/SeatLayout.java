package com.dbms.cineshow.dto.seatLayout;

import java.util.List;


import com.dbms.cineshow.dto.show.ShowInfo;
import com.dbms.cineshow.jdbcModels.TheatreRecord;

public record SeatLayout (
    MovieSummary movie,
    TheatreRecord theatre,
    ShowInfo show,
    List<SeatInfo> seats
){}

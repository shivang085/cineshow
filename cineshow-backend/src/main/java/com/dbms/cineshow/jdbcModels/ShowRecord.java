package com.dbms.cineshow.jdbcModels;

import java.time.LocalDate;

import java.time.LocalTime;

import com.dbms.cineshow.jdbcModels.enums.ShowFormat;
import com.dbms.cineshow.jdbcModels.enums.ShowStatus;

import lombok.With;


@With 
public record ShowRecord(

    Integer showId,
    LocalDate showDate,
    LocalTime showTime,
    Long ticketPrice,
    Integer availableSeats,
    ShowStatus showStatus,
    String showLanguage,
    ShowFormat showFormat,
    Integer movieId,
    Integer screenId
) {}
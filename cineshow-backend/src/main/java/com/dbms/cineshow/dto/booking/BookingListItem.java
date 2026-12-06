package com.dbms.cineshow.dto.booking;

import java.time.LocalDate;
import java.time.LocalTime;

public record BookingListItem (
    Integer bookingId,
    Integer totalSeatsCount,
    String bookingStatus,
    String title,
    String poster,
    String name,
    String city,
    String screenName,
    LocalDate showDate,
    LocalTime showTime,
    String showLanguage,
    String showFormat
){}

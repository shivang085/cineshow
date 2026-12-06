package com.dbms.cineshow.dto.booking;

import java.util.List;


public record BookingDetails (
    BookingFields bookingData,
    List<BookedSeatsInfo> bookedSeats
){}

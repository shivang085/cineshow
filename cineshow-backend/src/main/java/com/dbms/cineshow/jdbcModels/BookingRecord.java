package com.dbms.cineshow.jdbcModels;

import java.time.LocalDateTime;

import com.dbms.cineshow.jdbcModels.enums.BookingStatus;

public record BookingRecord(
    Integer bookingId,
    Integer userId,
    LocalDateTime bookingDateTime,
    BookingStatus bookingStatus,
    Long totalAmount,
    Integer totalSeatsCount
) {}
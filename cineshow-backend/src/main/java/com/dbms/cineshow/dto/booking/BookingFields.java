package com.dbms.cineshow.dto.booking;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import com.dbms.cineshow.jdbcModels.enums.BookingStatus;
import com.dbms.cineshow.jdbcModels.enums.PaymentMethod;
import com.dbms.cineshow.jdbcModels.enums.PaymentStatus;

public record BookingFields(
    // MovieSummary
    Integer movieId,
    String title,
    String poster,
    String genre,
    String certificate,
    Integer duration,

    // TheatreRecord
    Integer theatreId,
    String name,
    String contactNo,
    String buildingName,
    String street,
    String area,
    String city,
    String state,
    String pinCode,

    // ScreenRecord
    String screenName,

    // ShowInfo
    Integer showId,
    LocalDate showDate,
    LocalTime showTime,
    Long ticketPrice,
    Integer availableSeats,
    String showLanguage,
    String showFormat,

    // BookingRecord
    Integer bookingId,
    Integer userId,
    LocalDateTime bookingDateTime,
    BookingStatus bookingStatus,
    Long totalAmount,
    Integer totalSeatsCount,

    // Payment fields
    PaymentMethod paymentMethod,
    String transactionId,
    Long paymentAmount,
    LocalDateTime paymentDateTime,
    PaymentStatus paymentStatus
) {}












// package com.dbms.cineshow.dto.booking;

// import java.util.List;

// import com.dbms.cineshow.dto.seatLayout.MovieSummary;
// import com.dbms.cineshow.dto.seatLayout.SeatInfo;
// import com.dbms.cineshow.dto.show.ShowInfo;
// import com.dbms.cineshow.jdbcModels.BookingRecord;
// import com.dbms.cineshow.jdbcModels.PaymentRecord;
// import com.dbms.cineshow.jdbcModels.TheatreRecord;

// public record BookingDetails (
//     MovieSummary movie,
//     TheatreRecord theatre,
//     ShowInfo show,
//     BookingRecord booking,
//     PaymentRecord payment,
//     List<SeatInfo> bookedSeats
// ){}

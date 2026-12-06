package com.dbms.cineshow.jdbcModels;

import java.time.LocalDateTime;

import com.dbms.cineshow.jdbcModels.enums.PaymentMethod;
import com.dbms.cineshow.jdbcModels.enums.PaymentStatus;

public record PaymentRecord(
    Integer paymentId,
    PaymentMethod paymentMethod,
    String transactionId,
    Long paymentAmount,
    LocalDateTime paymentDateTime,
    PaymentStatus paymentStatus,
    Integer bookingId
) {}
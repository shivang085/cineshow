package com.dbms.cineshow.dto.booking;

import java.util.List;

public record CheckoutRequest(
    Integer showId,
    List<Integer> selectedSeats,
    String paymentMethod
) {}
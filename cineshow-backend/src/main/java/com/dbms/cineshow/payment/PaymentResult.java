package com.dbms.cineshow.payment;

import com.dbms.cineshow.jdbcModels.enums.PaymentStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter 
@AllArgsConstructor 
public class PaymentResult {

    private String transactionId;

    private PaymentStatus paymentStatus;
}

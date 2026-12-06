package com.dbms.cineshow.payment;

import com.dbms.cineshow.jdbcModels.enums.PaymentMethod;

public interface PaymentGateway {

    public PaymentResult processPayment(Long amount, PaymentMethod paymentMethod);
    
}

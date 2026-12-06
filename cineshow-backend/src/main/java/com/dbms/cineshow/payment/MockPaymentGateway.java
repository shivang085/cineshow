package com.dbms.cineshow.payment;

import java.util.UUID;

import org.springframework.stereotype.Component;

import com.dbms.cineshow.jdbcModels.enums.PaymentMethod;
import com.dbms.cineshow.jdbcModels.enums.PaymentStatus;

@Component 
public class MockPaymentGateway implements PaymentGateway {
    
    @Override 
    public PaymentResult processPayment(Long amount, PaymentMethod paymentMethod){
        String transactionId = "MOCK-" + UUID.randomUUID();

        return new PaymentResult(
                transactionId,
                PaymentStatus.SUCCESS
        );
    }
}

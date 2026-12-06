package com.dbms.cineshow.exception;

public class BookingFailedException extends RuntimeException {
    
    public BookingFailedException(String message){
        super(message);
    }
}

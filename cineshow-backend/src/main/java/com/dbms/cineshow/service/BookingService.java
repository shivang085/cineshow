package com.dbms.cineshow.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.dto.booking.BookedSeatsInfo;
import com.dbms.cineshow.dto.booking.BookingDetails;
import com.dbms.cineshow.dto.booking.BookingFields;
import com.dbms.cineshow.dto.booking.CheckoutRequest;
import com.dbms.cineshow.exception.BookingFailedException;
import com.dbms.cineshow.jdbcModels.PaymentRecord;
import com.dbms.cineshow.jdbcModels.enums.PaymentMethod;
import com.dbms.cineshow.jdbcModels.enums.PaymentStatus;
import com.dbms.cineshow.payment.PaymentGateway;
import com.dbms.cineshow.payment.PaymentResult;
import com.dbms.cineshow.repository.BookingRepository;
import com.dbms.cineshow.repository.PaymentRepository;
import com.dbms.cineshow.repository.ShowSeatAllocationRepository;

import jakarta.transaction.Transactional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired 
    private PaymentGateway paymentGateway;

    @Autowired 
    private PaymentRepository paymentRepository;

    @Autowired 
    private ShowSeatAllocationRepository seatAllocationRepository;

    @Transactional 
    public BookingDetails checkout(CheckoutRequest request, Integer customerId) {

        // request validation
        validateRequest(request);
        
        // show validation
        bookingRepository.validateShow(request.showId());
        
        // claim seats
        int claimedSeats = bookingRepository.claimSeats(request);
        if(claimedSeats != request.selectedSeats().size()){
            throw new BookingFailedException("Selected one or more seats are not available for booking.");
        }
        
        // calculate total
        Long totalAmount = bookingRepository.getTicketPrice(request.showId()) * claimedSeats;
        
        // create booking
        Integer bookingId = bookingRepository.createBooking(customerId, totalAmount, claimedSeats);
        
        //create booked seats
        bookingRepository.createBookedSeats(bookingId, request.showId(), request.selectedSeats());
        
        // handle payment
        PaymentMethod paymentMethod = PaymentMethod.valueOf(request.paymentMethod());
        
        PaymentResult paymentResult = paymentGateway.processPayment( totalAmount, paymentMethod);
        
        if(paymentResult.getPaymentStatus() != PaymentStatus.SUCCESS){
            // create failed payment
            paymentRepository.createPayment(new PaymentRecord(
                null, paymentMethod, paymentResult.getTransactionId(), totalAmount,
                LocalDateTime.now(), PaymentStatus.FAILED, bookingId
            ));
            
            // set the booking to failed
            bookingRepository.failBooking(bookingId);
            
            // release seats    
            bookingRepository.releaseSeats(request);
            
            throw new BookingFailedException("Payment Failed.");
        }
        
        // create successful payment
        paymentRepository.createPayment(new PaymentRecord(
            null, paymentMethod, paymentResult.getTransactionId(), totalAmount,
            LocalDateTime.now(), PaymentStatus.SUCCESS, bookingId
        ));

        //confirm booking
        bookingRepository.confirmBooking(bookingId);

        //update available seats
        seatAllocationRepository.updateAvailableSeats(request.showId());

        // return
        return getBookingDetails(bookingId);

    }

    public BookingDetails getBookingDetails(Integer bookingId){

        BookingFields fields = bookingRepository.getBookingFields(bookingId);

        List<BookedSeatsInfo> bookedSeats = bookingRepository.getBookedSeats(bookingId);

        return new BookingDetails(fields, bookedSeats);
    }

    private void validateRequest(CheckoutRequest request) {

        if (request == null) {
            throw new IllegalArgumentException("Request cannot be null");
        }

        if (request.showId() == null) {
            throw new IllegalArgumentException("Show ID cannot be null");
        }

        if (request.selectedSeats() == null || request.selectedSeats().isEmpty()) {

            throw new IllegalArgumentException("At least one seat must be selected");
        }

        if (request.paymentMethod() == null || request.paymentMethod().isBlank()) {

            throw new IllegalArgumentException("Payment method cannot be empty");
        }

        if ( ! PaymentMethod.valueOf(request.paymentMethod()).toString().equals(request.paymentMethod()) ){
            System.out.println(request.paymentMethod());
            System.out.println(PaymentMethod.valueOf(request.paymentMethod()).toString());
            throw new IllegalArgumentException("Invalid Payment Method.");
        }

        for (Integer seatId : request.selectedSeats()) {

            if (seatId == null || seatId <= 0) {

                throw new IllegalArgumentException("Invalid seat ID");
            }
        }
    }

}

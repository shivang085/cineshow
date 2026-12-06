package com.dbms.cineshow.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.booking.BookingDetails;
import com.dbms.cineshow.dto.booking.CheckoutRequest;
import com.dbms.cineshow.security.user.CustomUserDetails;
import com.dbms.cineshow.service.BookingService;

@RestController 
@RequestMapping ("/api/bookings")
public class BookingController {

    @Autowired 
    private BookingService bookingService;

    @PostMapping ("/checkout")
    public ResponseEntity<BookingDetails> checkout(
        @AuthenticationPrincipal CustomUserDetails user,
        @RequestBody CheckoutRequest request){
            Integer customerId = user.getUserId();
            BookingDetails booking = bookingService.checkout(request, customerId);
            return new ResponseEntity<>(booking, HttpStatus.CREATED);
    }

    @GetMapping ("/{bookingId}")
    public ResponseEntity<BookingDetails> getBooking(
        @PathVariable Integer bookingId,
        @AuthenticationPrincipal CustomUserDetails user){

            BookingDetails booking = bookingService.getBookingDetails(bookingId);
            if(user.getRole() == "ADMIN" || user.getUserId() == booking.bookingData().userId()){
                return new ResponseEntity<>(booking, HttpStatus.OK);
            }
            return new ResponseEntity<>(HttpStatus.FORBIDDEN);
    }
}

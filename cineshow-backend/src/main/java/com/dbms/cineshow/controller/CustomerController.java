package com.dbms.cineshow.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.booking.BookingListItem;
import com.dbms.cineshow.jdbcModels.CustomerRecord;
import com.dbms.cineshow.security.user.CustomUserDetails;
import com.dbms.cineshow.service.CustomerService;

@RestController 
@RequestMapping ("/api/customer")
public class CustomerController {


    @Autowired 
    private CustomerService customerService;
    
    @GetMapping ("/profile")
    public ResponseEntity<CustomerRecord> getProfileDetails(
        @AuthenticationPrincipal CustomUserDetails user
    ){
        if(user.getRole() != "CUSTOMER"){
            return new ResponseEntity<> (HttpStatus.FORBIDDEN);
        }
        
        return new ResponseEntity<>(
            customerService.getProfileDetails(user.getUserId()),
            HttpStatus.OK
        );
    }

    @GetMapping ("/bookings")
    public ResponseEntity<List<BookingListItem>> getMyBookings(
        @AuthenticationPrincipal CustomUserDetails user
    ){
        
        return new ResponseEntity<>(
            customerService.getMyBookings(user.getUserId()),
            HttpStatus.OK
        );
    }
}

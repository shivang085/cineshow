package com.dbms.cineshow.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.seatLayout.SeatLayout;
import com.dbms.cineshow.service.SeatService;

@RestController 
@RequestMapping ("/api/seats")
public class SeatControlller {

    @Autowired 
    private SeatService seatService;
    
    @GetMapping ("/{showId}")
    public ResponseEntity<SeatLayout> getSeatLayout(@PathVariable Integer showId){

        SeatLayout layout = seatService.getSeatLayout(showId);

        return new ResponseEntity<>(layout, HttpStatus.OK);
    }
}

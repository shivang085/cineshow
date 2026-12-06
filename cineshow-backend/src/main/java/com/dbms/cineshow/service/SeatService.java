package com.dbms.cineshow.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.dto.seatLayout.SeatLayout;
import com.dbms.cineshow.repository.SeatRepository;

@Service 
public class SeatService {
    
    @Autowired 
    private SeatRepository seatRepository;

    public SeatLayout getSeatLayout(Integer showId){

        return seatRepository.getSeatLayout(showId);
    }
}

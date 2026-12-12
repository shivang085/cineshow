package com.dbms.cineshow.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.dto.admin.CreateScreenRecord;
import com.dbms.cineshow.dto.admin.SeatRowCount;
import com.dbms.cineshow.jdbcModels.ScreenRecord;
import com.dbms.cineshow.repository.ScreenRepository;
import com.dbms.cineshow.repository.SeatRepository;

@Service 
public class ScreenService {
    
    @Autowired 
    private ScreenRepository screenRepository;

    @Autowired 
    private SeatRepository seatRepository;

    public CreateScreenRecord createScreen(CreateScreenRecord record){
        ScreenRecord createdScreen = screenRepository.save(record.screen());

        List<SeatRowCount> seats = new ArrayList<>();

        for(SeatRowCount seat : record.seats()){
            Integer createdCount = seatRepository.save(createdScreen.screenId() , seat);
            seats.add(seat.withSeatCount(createdCount));
        }

        return new CreateScreenRecord(createdScreen, seats);
    }

    public List<ScreenRecord> getScreensByTheatre(Integer theatreId){
        if(theatreId == null){
            throw new IllegalArgumentException("Theatre Id cannot be null");
        }
        
        return screenRepository.getScreensByTheatre(theatreId);
    }
}

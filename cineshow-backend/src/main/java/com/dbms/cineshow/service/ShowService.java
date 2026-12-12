package com.dbms.cineshow.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cglib.core.Local;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.dbms.cineshow.dto.show.MovieGroupedShows;
import com.dbms.cineshow.dto.show.TheatreGroupedShows;
import com.dbms.cineshow.exception.CreationFailedException;
import com.dbms.cineshow.jdbcModels.SeatRecord;
import com.dbms.cineshow.jdbcModels.ShowRecord;
import com.dbms.cineshow.repository.SeatRepository;
import com.dbms.cineshow.repository.ShowRepository;
import com.dbms.cineshow.repository.ShowSeatAllocationRepository;

@Service 
public class ShowService {

    @Autowired 
    private ShowRepository showRepository;

    @Autowired 
    private SeatRepository seatRepository;

    @Autowired 
    private ShowSeatAllocationRepository showSeatAllocationRepository;

    public List<TheatreGroupedShows> getShowsByMovie(Integer movieId, LocalDate date){

        if(date == null){
            date = LocalDate.now();
        }

        return showRepository.getShowsByMovie(movieId, date);
    }

    public List<MovieGroupedShows> getShowsByTheatre(Integer theatreId, LocalDate date){

        if(date == null){
            date = LocalDate.now();
        }

        return showRepository.getShowsByTheatre(theatreId, date);
    }


    @Transactional 
    public ShowRecord createShow(ShowRecord show){
        
        if(showRepository.checkConflict(show)){
            throw new CreationFailedException("Show Timings conflict for this screen");
        }
        
        try {

            ShowRecord created = showRepository.save(show);

            List<SeatRecord> seats = seatRepository.getSeatsByScreen(created.screenId());
            
            showSeatAllocationRepository.createAllocation(created.showId(), seats);

            return created;

        } catch (Exception e) {
            throw new CreationFailedException(e.getMessage());
        }
    }

    public List<ShowRecord> getShowsByScreen(Integer screenId, LocalDate date){
        if(screenId == null){
            throw new IllegalArgumentException("Screen ID cannot be null.");
        }

        if(date == null){
            date = LocalDate.now();
        }

        return showRepository.getShowsByScreen(screenId, date);
    }
}

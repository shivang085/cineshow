package com.dbms.cineshow.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.jdbcModels.TheatreRecord;
import com.dbms.cineshow.jpaModels.Theatre;
import com.dbms.cineshow.repository.TheatreRepository;

@Service 
public class TheatreService {
    
    @Autowired 
    private TheatreRepository theatreRepository;


    public List<Theatre> getTheatresByCity(String city){
        if(city == ""){
            city = null;
        }

        return theatreRepository.getTheatresByCity(city);
    }

    public Theatre getTheatreDetais(Integer theatreId) {
        
        return theatreRepository.getTheatreDetails(theatreId);
    }

    public TheatreRecord createTheatre(TheatreRecord t){
        return theatreRepository.save(t);
    }

    public List<TheatreRecord> getAllTheatres(String city){
        if(city == null || city == ""){
            city = null;
        }

        return theatreRepository.getAllTheatres(city);
    }
}

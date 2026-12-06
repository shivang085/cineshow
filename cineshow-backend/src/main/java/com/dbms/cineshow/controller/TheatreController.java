package com.dbms.cineshow.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.jpaModels.Theatre;
import com.dbms.cineshow.service.TheatreService;

@RestController 
@RequestMapping ("/api/theatres")
public class TheatreController {

    @Autowired 
    private TheatreService theatreService;
    
    @GetMapping ("/filter")
    public ResponseEntity<List<Theatre>> getTheatresByCity(
        @RequestParam (required = false) String city){
            return new ResponseEntity<>(theatreService.getTheatresByCity(city), HttpStatus.OK);
    }

    @GetMapping ("/{theatreId}")
    public ResponseEntity<Theatre> getTheatreDetails(
        @PathVariable Integer theatreId){
            return new ResponseEntity<>(theatreService.getTheatreDetais(theatreId), HttpStatus.OK);
    }



}

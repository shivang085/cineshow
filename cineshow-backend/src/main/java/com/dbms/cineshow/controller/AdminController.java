package com.dbms.cineshow.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.admin.CreateScreenRecord;
import com.dbms.cineshow.jdbcModels.ShowRecord;
import com.dbms.cineshow.jdbcModels.TheatreRecord;
import com.dbms.cineshow.jpaModels.Movie;
import com.dbms.cineshow.service.MovieService;
import com.dbms.cineshow.service.ScreenService;
import com.dbms.cineshow.service.ShowService;
import com.dbms.cineshow.service.TheatreService;

@RestController 
@RequestMapping ("/api/admin")
public class AdminController {

    @Autowired 
    private MovieService movieService;

    @Autowired 
    private TheatreService theatreService;

    @Autowired 
    private ScreenService screenService;

    @Autowired 
    private ShowService showService;


    
    @PostMapping ("/movie")
    public ResponseEntity<Movie> createMovie(@RequestBody Movie m){

        if(m == null){
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Movie createdMovie = movieService.createMovie(m);
        
        return new ResponseEntity<>(createdMovie, HttpStatus.CREATED);
    }

    @PostMapping ("/theatre")
    public ResponseEntity<TheatreRecord> createTheatre(@RequestBody TheatreRecord t){

        if(t == null){
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        
        return new ResponseEntity<>(theatreService.createTheatre(t), HttpStatus.CREATED);
    }

    @PostMapping ("/screen")
    public ResponseEntity<CreateScreenRecord> createScreen(@RequestBody CreateScreenRecord record){
        
        return new ResponseEntity<>(screenService.createScreen(record), HttpStatus.CREATED);
    }

    @PostMapping ("/show")
    public ResponseEntity<ShowRecord> createShow(@RequestBody ShowRecord show){
        return new ResponseEntity<>(showService.createShow(show), HttpStatus.CREATED);
    }

}

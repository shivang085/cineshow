package com.dbms.cineshow.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.admin.CreateScreenRecord;
import com.dbms.cineshow.jdbcModels.ScreenRecord;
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

    @GetMapping ("/theatres")
    public  ResponseEntity<List<TheatreRecord>> getAllTheatres(
        @RequestParam  (required = false) String city
    ){
        return new ResponseEntity<>(theatreService.getAllTheatres(city), HttpStatus.OK);
    }

    @GetMapping ("/theatres/{theatreId}/screens")
    public ResponseEntity<List<ScreenRecord>> getScreensByTheatre(
        @PathVariable  Integer theatreId
    ){
        return new ResponseEntity<>(screenService.getScreensByTheatre(theatreId), HttpStatus.OK);
    }

    @GetMapping("/screens/{screenId}/shows")
    public ResponseEntity<List<ShowRecord>> getShowsByScreen(
        @PathVariable Integer screenId,
        @RequestParam (required = false) LocalDate date
    ){
        return new ResponseEntity<>(showService.getShowsByScreen(screenId, date), HttpStatus.OK);
    }

    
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

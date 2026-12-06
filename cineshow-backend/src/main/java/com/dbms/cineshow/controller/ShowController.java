package com.dbms.cineshow.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.show.MovieGroupedShows;
import com.dbms.cineshow.dto.show.TheatreGroupedShows;
import com.dbms.cineshow.service.ShowService;

@RestController 
@RequestMapping ("/api/shows")
public class ShowController {

    @Autowired 
    private ShowService showService;

    @GetMapping ("/movie/{movieId}/filter")
    public List<TheatreGroupedShows> getShowsByMovie(
        @PathVariable Integer movieId,
        @RequestParam (required = false) LocalDate date){
        
            return showService.getShowsByMovie(movieId, date);
    }

    @GetMapping ("/theatre/{theatreId}/filter")
    public List<MovieGroupedShows> getShowsByTheatre(
        @PathVariable Integer theatreId,
        @RequestParam (required = false) LocalDate date){

            return showService.getShowsByTheatre(theatreId, date);
    }



    
}

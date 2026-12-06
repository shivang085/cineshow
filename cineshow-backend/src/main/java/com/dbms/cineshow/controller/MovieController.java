package com.dbms.cineshow.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dbms.cineshow.dto.movie.CastMember;
import com.dbms.cineshow.dto.movie.MovieDetails;
import com.dbms.cineshow.dto.movie.MovieListItem;
import com.dbms.cineshow.service.MovieService;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

        @Autowired 
        private MovieService movieService;

        
        @GetMapping("/nowshowing")
        public ResponseEntity<List<MovieListItem>> getNowShowing() {
                
                return ResponseEntity.ok(
                                movieService.getNowShowing());
        }

        @GetMapping("/upcoming")
        public ResponseEntity<List<MovieListItem>> getUpcoming() {

                return ResponseEntity.ok(
                                movieService.getUpcoming());
        }

        @GetMapping()
        public ResponseEntity<List<MovieListItem>> getMovies() {

                return new ResponseEntity<>(movieService.getMovies(), HttpStatus.OK);
        }

        @GetMapping("/{movieId}")
        public ResponseEntity<MovieDetails> getMovieDetails(@PathVariable Integer movieId) {
                MovieDetails m = movieService.getMovieDetails(movieId);
                return new ResponseEntity<>(m, HttpStatus.OK);
        }

        @GetMapping ("/{movieId}/cast")
        public ResponseEntity<List<CastMember>> getMovieCast(@PathVariable Integer movieId){
                return new ResponseEntity<>(movieService.getMovieCast(movieId), HttpStatus.OK);
        }
}

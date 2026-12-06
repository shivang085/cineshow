package com.dbms.cineshow.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dbms.cineshow.dto.movie.CastMember;
import com.dbms.cineshow.dto.movie.MovieDetails;
import com.dbms.cineshow.dto.movie.MovieListItem;
import com.dbms.cineshow.jpaModels.Movie;
import com.dbms.cineshow.repository.MovieRepository;

@Service 
public class MovieService {

        @Autowired 
        private MovieRepository movieRepository;

        public List<MovieListItem> getNowShowing() {

                return movieRepository.getNowShowing();
        }

        public List<MovieListItem> getUpcoming() {

                return movieRepository.getUpcoming();
        }

        public List<MovieListItem> getMovies(){
                return movieRepository.getMovies();
        }

        public MovieDetails getMovieDetails(Integer movieId){
                return movieRepository.getMovieDetails(movieId);
        }


        public Movie createMovie(Movie m){
                return movieRepository.saveMovie(m);
        }

        public List<CastMember> getMovieCast(Integer movieId){
                return movieRepository.getMovieCast(movieId);
        }
}

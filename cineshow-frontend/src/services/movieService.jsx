import { apiRequest } from "./api";

const BASE_URL = "http://localhost:8080/api/movies"
const ADMIN_URL = "http://localhost:8080/api/admin"

export async function getNowShowingMovies() {
    return await apiRequest(`/movies/nowshowing`);
    if(!response.ok){
        throw new Error("Failed to fetch Now Showing Movies");
    }

    return await response.json();
}

export async function getUpcomingMovies() {
    
    return await apiRequest(`/movies/upcoming`);
}

export async function getMovies() {

    return await apiRequest(`/movies`);
}

export async function getMovieDetails(movieId){
    return await apiRequest(`/movies/${movieId}`);
}

export async function getMovieCast(movieId){
    return await apiRequest(`/movies/${movieId}/cast`);
}



export async function addMovie(movie, token){
    return await apiRequest(`/admin/movie`,
        {
            method: "POST",
            headers: {
                "Content-Type" :  "application/json"
            },
            body: JSON.stringify(movie)
        }, token
    )
}
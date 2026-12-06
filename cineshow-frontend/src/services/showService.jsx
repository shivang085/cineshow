import { apiRequest } from "./api";

export async function getShowsByMovie(movieId, date) {

    return await apiRequest(
        `/shows/movie/${movieId}/filter?date=${encodeURIComponent(date)}`
    );
}

export async function getShowsByTheatre(theatreId, date) {

    return await apiRequest(
        `/shows/theatre/${theatreId}/filter?date=${encodeURIComponent(date)}`
    );
}

export async function getSeatLayout(showId) {
    return await apiRequest(
        `/seats/${showId}`
    );
}
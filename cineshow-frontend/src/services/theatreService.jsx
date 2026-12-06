import { apiRequest } from "./api";

export async function getTheatresByCity(city) {

    return await apiRequest(
        `/theatres/filter?city=${encodeURIComponent(city)}`
    );
}

export async function getTheatreDetails(theatreId) {

    return await apiRequest(`/theatres/${theatreId}`);
}
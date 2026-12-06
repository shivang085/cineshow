import { apiRequest } from "./api";


export async function getProfileDetails(token) {

    return await apiRequest(`/customer/profile`, {}, token);
}


export async function getMyBookings(token) {

    return await apiRequest(`/customer/bookings`, {}, token);
}


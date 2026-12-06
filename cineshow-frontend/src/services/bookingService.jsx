import { apiRequest } from "./api";

export async function checkoutBooking(checkoutRequest, token) {

    return await apiRequest(
        "/bookings/checkout",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(checkoutRequest)
        },
        token
    );
}

export async function getBookingDetails(bookingId, token) {

    return await apiRequest(`/bookings/${bookingId}`, {}, token);
}

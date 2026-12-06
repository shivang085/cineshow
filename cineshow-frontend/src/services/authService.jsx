import { apiRequest } from "./api";


export async function registerCustomer(customer) {

    return await apiRequest(`/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(customer)
    });

}


export async function loginCustomer(credentials) {

    return await apiRequest(`/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });
}


export async function loginAdmin(credentials) {

    return await apiRequest(`/auth/admin/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    });
}


export async function getCurrentUser(token) {

    return await apiRequest(`/auth/me`, {}, token);
}
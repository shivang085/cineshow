const BASE_URL = "http://localhost:8080/api";

export async function apiRequest(url, options = {}, token = null) {

    const headers = {
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${url}`, {
        ...options,
        headers
    });

    if (!response.ok) {

        let errorData = {};

        try {
            errorData = await response.json();
        } catch {
            // Response was not JSON
        }

        const error = new Error(
            errorData.message || `Request failed: ${response.status}`
        );

        error.status = response.status;

        // Notify the correct authentication context
        if (response.status === 401 && token) {
            window.dispatchEvent(
                new CustomEvent("auth:unauthorized", {
                    detail: { token }
                })
            );
        }

        throw error;
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
}
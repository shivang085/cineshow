
import { createContext, useContext, useEffect, useState } from "react";
import { loginAdmin, getCurrentUser } from "../services/authService";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {

    const [admin, setAdmin] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore admin authentication after refresh
    useEffect(() => {

        async function loadAdmin() {

            const savedToken = sessionStorage.getItem("admin_token");

            if (!savedToken) {
                setLoading(false);
                return;
            }

            try {

                const currentAdmin = await getCurrentUser(savedToken);

                if (currentAdmin.role !== "ADMIN") {
                    throw new Error("Invalid admin session");
                }

                setToken(savedToken);
                setAdmin(currentAdmin);

            } catch (error) {

                sessionStorage.removeItem("admin_token");
                setToken(null);
                setAdmin(null);

            } finally {
                setLoading(false);
            }
        }

        loadAdmin();

    }, []);

    useEffect(() => {

        function handleUnauthorized(event) {

            if (event.detail.token !== token) {
                return;
            }

            logout();
        }

        window.addEventListener("auth:unauthorized", handleUnauthorized);

        return () => {
            window.removeEventListener("auth:unauthorized", handleUnauthorized);
        };

    }, [token]);


    // Admin login
    async function login(email, password) {

        const result = await loginAdmin({
            email: email,
            password: password
        });

        if (result.role !== "ADMIN") {
            throw new Error("This is not an admin account.");
        }

        sessionStorage.setItem("admin_token", result.token);

        setToken(result.token);

        setAdmin({
            userId: result.userId,
            email: result.email,
            role: result.role
        });

        return result;
    }

    // Admin logout
    function logout() {

        sessionStorage.removeItem("admin_token");

        setToken(null);
        setAdmin(null);
    }

    return (
        <AdminAuthContext.Provider
            value={{ admin, token, loading, login, logout }}
        >
            {children}
        </AdminAuthContext.Provider>
    );
}

export function useAdminAuth() {
    return useContext(AdminAuthContext);
}

import React, { createContext, useContext, useEffect, useState } from 'react'
import { getCurrentUser, loginCustomer } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {

    const [token, setToken] = useState(null)
    const [customer, setCustomer] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        async function loadCustomer() {

            const savedToken = sessionStorage.getItem("customer_token")

            if (!savedToken) {
                setLoading(false)
                console.log("No Customer Saved Token Found.")
                return;
            }

            try {

                const currentCustomer = await getCurrentUser(savedToken)

                if (currentCustomer.role !== "CUSTOMER") {
                    throw new Error("Invalid Customer Session ")
                }

                setToken(savedToken)
                setCustomer(currentCustomer)

            } catch (error) {
                console.log("Saved Token Expired or Invalid.")
                sessionStorage.removeItem("customer_token")
                setToken(null)
                setCustomer(null)
            }
            finally {
                setLoading(false)
            }
        }

        loadCustomer()
    }, [])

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

    async function login(email, password) {

        const user = await loginCustomer({
            email: email,
            password: password
        })
        // console.log("Logged in...")
        // console.log("Token Received : " + token)

        if (user.role !== "CUSTOMER") {
            throw new Error("This Account is not a Customer Account.")
        }

        sessionStorage.setItem("customer_token", user.token)

        setToken(user.token)

        setCustomer({
            userId: user.userId,
            email: user.email,
            role: user.role
        })

        return user;

    }

    function logout() {
        sessionStorage.removeItem("customer_token")
        setToken(null)
        setCustomer(null)
    }


    return (
        <AuthContext.Provider value={{
            token, customer, loading, login, logout
        }} >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}


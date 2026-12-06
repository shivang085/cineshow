
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function CustomerProtectedRoute({ children }) {
    const { customer, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <p>Checking customer authentication...</p>;
    }

    if (!customer) {
        return (
            <Navigate
                to="/login"
                state={{
                    redirectTo: location.pathname,
                    checkoutData: location.state
                }}
                replace
            />
        );
    }

    return children;
}

export default CustomerProtectedRoute;

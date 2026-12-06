
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function CustomerGuestRoute({ children }) {
    const { customer, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <p>Checking authentication...</p>;
    }

    if (customer) {
        return (
            <Navigate
                to={location.state?.redirectTo || "/"}
                state={location.state?.checkoutData}
                replace
            />
        );
    }

    return children;
}

export default CustomerGuestRoute;

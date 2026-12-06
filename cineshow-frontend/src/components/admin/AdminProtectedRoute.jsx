
import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

function AdminProtectedRoute({ children }) {

    const { admin, loading } = useAdminAuth();

    // Wait until we finish checking the saved token
    if (loading) {
        return <p>Checking admin authentication...</p>;
    }

    // If no admin is logged in, redirect to admin login
    if (!admin) {
        return <Navigate to="/admin/login" replace />;
    }

    // Admin is authenticated, show the requested page
    return children;
}

export default AdminProtectedRoute;

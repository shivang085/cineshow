import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

function AdminGuestRoute({ children }) {

    const { admin, loading } = useAdminAuth();

    if (loading) {
        return <p>Checking admin authentication...</p>;
    }

    if (admin) {
        return <Navigate to="/admin/movies/new" replace />;
    }

    return children;
}

export default AdminGuestRoute;
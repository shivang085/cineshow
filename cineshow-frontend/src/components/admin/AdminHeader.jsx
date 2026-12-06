import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

function AdminHeader() {

    const { admin, logout } = useAdminAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/admin/login");
    }

    return (
        <div className="flex justify-between items-center px-20 py-4 bg-gray-900 text-white">

            <div>
                <h1 className="text-3xl font-bold">Cineshow</h1>

                <p className="text-sm text-center rounded-lg bg-emerald-500 text-gray-900 font-bold">
                    ADMIN
                </p>
            </div>

            {admin && (
                <div className="flex items-center gap-4">
                    <span>{admin.email}</span>

                    <button
                        onClick={handleLogout}
                        className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700"
                    >
                        Logout
                    </button>
                </div>
            )}

        </div>
    );
}

export default AdminHeader;

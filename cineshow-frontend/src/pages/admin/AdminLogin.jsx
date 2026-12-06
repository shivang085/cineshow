import { useState } from "react";
import { loginAdmin } from "../../services/authService";
import { useAdminAuth } from "../../context/AdminAuthContext";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
    const {login} = useAdminAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Submit handler will go here.
    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            await login(email, password);

            navigate("/admin/movies/new");

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    }

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">

            <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl border border-gray-800">

                <h1 className="text-3xl font-bold text-center mb-2">
                    Admin Portal
                </h1>

                <p className="text-gray-400 text-center mb-8">
                    Sign in to manage Cineshow
                </p>     

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2">
                            Admin Email
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
                            placeholder="Enter admin email"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
                            placeholder="Enter password"
                        />
                    </div>

                    {error && (
                        <p className="text-red-400">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 p-3 rounded-lg"
                    >
                        {loading ? "Signing in..." : "Admin Login"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AdminLogin;
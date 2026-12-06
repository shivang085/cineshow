import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerCustomer } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        dob: "",
        gender: "",
        phoneNo: "",
        password: "",
        email: "",
        houseNo: "",
        street: "",
        area: "",
        city: "",
        state: "",
        pinCode: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // We'll add the handlers here.
    function handleChange(e) {

        const { name, value } = e.target;

        setCustomer(prevCustomer => ({
            ...prevCustomer,
            [name]: value
        }));
    }

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const result = await registerCustomer(customer);

            alert(`Registration successful! Your User ID is ${result.userId}`);

            navigate("/login");

        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white flex justify-center p-6">

            <div className="w-full max-w-3xl bg-gray-900 p-8 rounded-xl">

                <h1 className="text-3xl font-bold mb-2">
                    Create Account
                </h1>

                <p className="text-gray-400 mb-8">
                    Register for your Cineshow account
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Personal Details */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4">
                            Personal Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                name="firstName"
                                value={customer.firstName}
                                onChange={handleChange}
                                placeholder="First Name"
                                required
                                maxLength={20}
                                className="form-input"
                            />

                            <input
                                name="middleName"
                                value={customer.middleName}
                                onChange={handleChange}
                                placeholder="Middle Name"
                                maxLength={20}
                                className="form-input"
                            />

                            <input
                                name="lastName"
                                value={customer.lastName}
                                onChange={handleChange}
                                placeholder="Last Name"
                                maxLength={20}
                                className="form-input"
                            />

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">
                                    Date of Birth
                                </label>
                                <input
                                    type="date"
                                    name="dob"
                                    value={customer.dob}
                                    onChange={handleChange}
                                    className="form-input"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">
                                    Gender
                                </label>

                                <select
                                    name="gender"
                                    value={customer.gender}
                                    onChange={handleChange}
                                    className="form-input"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="O">Other</option>
                                </select>
                            </div>

                        </div>
                    </section>

                    {/* Account Details */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4">
                            Account Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                type="email"
                                name="email"
                                value={customer.email}
                                onChange={handleChange}
                                placeholder="Email"
                                required
                                maxLength={100}
                                className="form-input"
                            />

                            <input
                                type="tel"
                                name="phoneNo"
                                value={customer.phoneNo}
                                onChange={handleChange}
                                placeholder="Phone Number"
                                maxLength={10}
                                className="form-input"
                            />

                            <input
                                type="password"
                                name="password"
                                value={customer.password}
                                onChange={handleChange}
                                placeholder="Password"
                                required
                                className="form-input md:col-span-2"
                            />

                        </div>
                    </section>

                    {/* Address */}
                    <section>
                        <h2 className="text-xl font-semibold mb-4">
                            Address
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                name="houseNo"
                                value={customer.houseNo}
                                onChange={handleChange}
                                placeholder="House Number"
                                maxLength={10}
                                className="form-input"
                            />

                            <input
                                name="street"
                                value={customer.street}
                                onChange={handleChange}
                                placeholder="Street"
                                maxLength={50}
                                className="form-input"
                            />

                            <input
                                name="area"
                                value={customer.area}
                                onChange={handleChange}
                                placeholder="Area"
                                maxLength={50}
                                className="form-input"
                            />

                            <input
                                name="city"
                                value={customer.city}
                                onChange={handleChange}
                                placeholder="City"
                                maxLength={50}
                                className="form-input"
                            />

                            <input
                                name="state"
                                value={customer.state}
                                onChange={handleChange}
                                placeholder="State"
                                maxLength={50}
                                className="form-input"
                            />

                            <input
                                name="pinCode"
                                value={customer.pinCode}
                                onChange={handleChange}
                                placeholder="PIN Code"
                                maxLength={10}
                                className="form-input"
                            />

                        </div>
                    </section>

                    {error && (
                        <p className="text-red-400">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 p-3 rounded-lg"
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

                <p className="text-center text-gray-400 mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-blue-400 hover:underline">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
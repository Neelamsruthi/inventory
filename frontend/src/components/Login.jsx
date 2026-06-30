import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../api/api";
import { useAuth } from "../context/AuthContext"

const Login = () => {

    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.email.trim()) {
            return toast.error("Email is required");
        }

        if (!formData.password.trim()) {
            return toast.error("Password is required");
        }

        try {

            setLoading(true);

            const response = await api.post("/auth/login", formData);

            localStorage.setItem("token", response.data.token);

            setUser(response.data.user);

            toast.success(response.data.message);

            navigate("/dashboard");

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Login failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (
        <div className="container">
            <Toaster position="top-right" />

            <div className="row justify-content-center mt-5">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h3 className="text-center mb-4">
                                Inventory Management System
                            </h3>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading ? "Please Wait..." : "Login"}
                                </button>

                            </form>

                            <p className="text-center mt-3">

                                Don't have an account?

                                <Link
                                    to="/register"
                                    className="ms-2"
                                >
                                    Register
                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;
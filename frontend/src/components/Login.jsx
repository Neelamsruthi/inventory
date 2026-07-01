import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";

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
        <>
        <Navbar/>
        <div className="container-fluid bg-light min-vh-100 d-flex align-items-center justify-content-center py-5">
            <Toaster position="top-right" />

            <div className="row w-100 justify-content-center">
                <div className="col-10 col-sm-8 col-md-6 col-lg-4">
                    <div className="card border-0 shadow-lg rounded-3 overflow-hidden">
                        {/* Top Decorative Header Banner */}
                        <div className="bg-primary text-white py-4 px-3 text-center">
                            <h4 className="fw-bold mb-1">Welcome Back</h4>
                            <p className="small mb-0 opacity-75">Inventory Management System</p>
                        </div>

                        <div className="card-body p-4 p-sm-5">
                            <form onSubmit={handleSubmit} autoComplete="off">
                                {/* Email Field */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control form-control-lg border-2"
                                        style={{ focusBorderColor: '#0d6efd' }}
                                        name="email"
                                        placeholder="name@gmail.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* Password Field */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control form-control-lg border-2"
                                        name="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg w-100 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 mt-4"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
                                            <span>Please Wait...</span>
                                        </>
                                    ) : (
                                        "Sign In"
                                    )}
                                </button>
                            </form>

                            {/* Redirect Link */}
                            {/* <div className="text-center mt-4">
                                <span className="text-muted small">Don't have an account?</span>
                                <Link
                                    to="/register"
                                    className="ms-2 small fw-bold text-decoration-none text-primary"
                                >
                                    Register
                                </Link>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Login;
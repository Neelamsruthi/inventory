import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow px-4">
            <div className="container-fluid">
                {/* Brand Logo Link */}
                <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
                    <span>📦</span> IMS
                </Link>

                {/* Bootstrap 5 Mobile Toggle Button */}
                <button 
                    className="navbar-toggler border-0" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#imsNavbarContent" 
                    aria-controls="imsNavbarContent" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Collapsible Container */}
                <div className="collapse navbar-collapse" id="imsNavbarContent">
                    
                    {/* Navigation Routing Links (Visible only when authenticated) */}
                    {user && (
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-1">
                            <li className="nav-item">
                                <Link className="nav-link px-2.5 small fw-medium text-white-50" to="/products">Products</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link px-2.5 small fw-medium text-white-50" to="/suppliers">Suppliers</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link px-2.5 small fw-medium text-white-50" to="/sales">Sales</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link px-2.5 small fw-medium text-white-50" to="/customers">Customers</Link>
                            </li>
                        </ul>
                    )}

                    {/* Authentication Status/Actions Section */}
                    <div className="d-flex align-items-center gap-2 ms-auto mt-2 mt-lg-0">
                        {!user ? (
                            <>
                                <Link to="/" className="btn btn-sm btn-outline-light px-3 fw-medium">
                                    Home
                                </Link>
                                <Link to="/login" className="btn btn-sm btn-primary px-3 fw-medium">
                                    Login
                                </Link>
                            </>
                        ) : (
                            <>
                                <span className="text-light small me-2 bg-secondary bg-opacity-25 px-3 py-1.5 rounded-pill border border-secondary border-opacity-50">
                                    👤 Active User: <strong className="text-white">{user.name}</strong>
                                </span>
                                <button
                                    className="btn btn-sm btn-danger px-3 fw-medium shadow-sm"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
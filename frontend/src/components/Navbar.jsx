import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const handleLogout = () => {

        logout();

        navigate("/");

    };

    return (

        <nav className="navbar navbar-light bg-white shadow-sm px-4">

            <h4>
                Inventory Management System
            </h4>

            <div>

                <span className="me-3">
                    Welcome, {user?.name}
                </span>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

};

export default Navbar;
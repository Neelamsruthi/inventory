import { NavLink } from "react-router-dom";

const Sidebar = () => {
    return (
        <div
            className="bg-dark text-white p-3 d-flex flex-column shadow"
            style={{
                width: "260px",
                minHeight: "100vh",
                position: "sticky",
                top: 0
            }}
        >
            {/* Header Brand */}
            <div className="d-flex align-items-center justify-content-center my-3 pb-3 border-bottom border-secondary">
                <h4 className="text-center fw-bold mb-0 tracking-wide text-uppercase text-info">
                    Inventory Hub
                </h4>
            </div>

            {/* Navigation Links */}
            <ul className="nav nav-pills flex-column mb-auto gap-1">
                <li className="nav-item">
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all d-flex align-items-center ${isActive ? "active bg-primary fw-bold" : "hover-bg-secondary"}`
                        }
                    >
                        Dashboard
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/categories"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Categories
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/products"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Products
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/suppliers"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Suppliers
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/customers"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Customers
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/purchases"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Purchases
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/sales"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Sales
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/reports"
                        className={({ isActive }) => 
                            `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                        }
                    >
                        Reports
                    </NavLink>
                </li>
            </ul>

            {/* Footer Profile Link */}
            <div className="pt-3 border-top border-secondary">
                <NavLink
                    to="/profile"
                    className={({ isActive }) => 
                        `nav-link text-white py-2.5 px-3 rounded-2 transition-all ${isActive ? "active bg-primary fw-bold" : ""}`
                    }
                >
                    Profile
                </NavLink>
            </div>
        </div>
    );
};

export default Sidebar;
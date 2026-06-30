import { NavLink } from "react-router-dom";

const Sidebar = () => {

    return (
        <div
            className="bg-dark text-white p-3"
            style={{
                width: "250px",
                minHeight: "100vh"
            }}
        >
            <h3 className="text-center mb-4">
                Inventory
            </h3>

            <NavLink
                to="/dashboard"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Dashboard
            </NavLink>

            <NavLink
                to="/categories"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Categories
            </NavLink>

            <NavLink
                to="/products"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Products
            </NavLink>

            <NavLink
                to="/suppliers"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Suppliers
            </NavLink>

            <NavLink
                to="/customers"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Customers
            </NavLink>

            <NavLink
                to="/purchases"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Purchases
            </NavLink>

            <NavLink
                to="/sales"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Sales
            </NavLink>

            <NavLink
                to="/reports"
                className="btn btn-dark w-100 text-start mb-2"
            >
                Reports
            </NavLink>

            <NavLink
                to="/profile"
                className="btn btn-dark w-100 text-start"
            >
                Profile
            </NavLink>

        </div>
    );

};

export default Sidebar;
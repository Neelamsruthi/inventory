import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1 bg-light min-vh-100">

        <Navbar />

        <div className="container-fluid p-4">
          <Outlet />
        </div>

      </div>

    </div>
  );
};

export default MainLayout;
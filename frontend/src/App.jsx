import { Routes, Route } from "react-router-dom";

import Login from "./components/Login"
import Register from "./components/Register"
import Dashboard from "./pages/dashboard/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Category from "./pages/Category";

function App() {

    return (

        <Routes>

            <Route path="/" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
            <Route
    path="/categories"
    element={
        <ProtectedRoute>
            <Category />
        </ProtectedRoute>
    }
/>

        </Routes>

    );

}

export default App;
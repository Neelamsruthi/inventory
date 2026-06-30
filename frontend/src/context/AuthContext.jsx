import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchUser = async () => {

            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {

                const response = await api.get("/profile");

                setUser(response.data.data);

            } catch (error) {

                localStorage.removeItem("token");
                setUser(null);

            } finally {

                setLoading(false);

            }

        };

        fetchUser();

    }, []);

    const logout = () => {

        localStorage.removeItem("token");
        setUser(null);

    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                logout,
                loading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
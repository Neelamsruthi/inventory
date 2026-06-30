import React, { useEffect, useState } from "react";
import api from "../api/api";

const Dashboard = () => {
    const [data, setData] = useState({
        products: 0,
        categories: 0,
        suppliers: 0,
        customers: 0,
        sales: 0,
        lowStock: []
    });

    const loadDashboard = async () => {
        const [p, c, s, cu, sa, ls] = await Promise.all([
            api.get("/products"),
            api.get("/categories"),
            api.get("/suppliers"),
            api.get("/customers"),
            api.get("/sales"),
            api.get("/reports/low-stock")
        ]);

        setData({
            products: p.data.data.length,
            categories: c.data.data.length,
            suppliers: s.data.data.length,
            customers: cu.data.data.length,
            sales: sa.data.data.length,
            lowStock: ls.data.data
        });
    };

    useEffect(() => {
        loadDashboard();
    }, []);

    return (
        <div>
            <h2>Dashboard</h2>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <div style={{ border: "1px solid", padding: "10px" }}>
                    Products: {data.products}
                </div>

                <div style={{ border: "1px solid", padding: "10px" }}>
                    Categories: {data.categories}
                </div>

                <div style={{ border: "1px solid", padding: "10px" }}>
                    Suppliers: {data.suppliers}
                </div>

                <div style={{ border: "1px solid", padding: "10px" }}>
                    Customers: {data.customers}
                </div>

                <div style={{ border: "1px solid", padding: "10px" }}>
                    Sales: {data.sales}
                </div>
            </div>

            <h3>Low Stock Products</h3>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Stock</th>
                        <th>Min Stock</th>
                    </tr>
                </thead>

                <tbody>
                    {data.lowStock.map((p) => (
                        <tr key={p._id}>
                            <td>{p.productName}</td>
                            <td>{p.stock}</td>
                            <td>{p.minimumStock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;
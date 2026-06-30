import React, { useEffect, useState } from "react";
import api from "../api/api";

const Reports = () => {
    const [daily, setDaily] = useState([]);
    const [monthly, setMonthly] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [lowStock, setLowStock] = useState([]);
    const [topProducts, setTopProducts] = useState([]);

    const loadReports = async () => {
        const [d, m, i, l, t] = await Promise.all([
            api.get("/reports/daily"),
            api.get("/reports/monthly"),
            api.get("/reports/inventory"),
            api.get("/reports/low-stock"),
            api.get("/reports/top-products")
        ]);

        setDaily(d.data.data);
        setMonthly(m.data.data);
        setInventory(i.data.data);
        setLowStock(l.data.data);
        setTopProducts(t.data.data);
    };

    useEffect(() => {
        loadReports();
    }, []);

    return (
        <div>
            <h2>Reports</h2>

            <h3>Daily Sales</h3>
            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Total Sales</th>
                    </tr>
                </thead>
                <tbody>
                    {daily.map((d, i) => (
                        <tr key={i}>
                            <td>{d._id}</td>
                            <td>{d.totalSales}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Monthly Sales</h3>
            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Month</th>
                        <th>Total Sales</th>
                    </tr>
                </thead>
                <tbody>
                    {monthly.map((m, i) => (
                        <tr key={i}>
                            <td>{m._id}</td>
                            <td>{m.totalSales}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Inventory Report</h3>
            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Stock</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {inventory.map((i, index) => (
                        <tr key={index}>
                            <td>{i.productName}</td>
                            <td>{i.stock}</td>
                            <td>{i.stock <= i.minimumStock ? "Low Stock" : "OK"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Low Stock Products</h3>
            <table border="1" width="100%">
                <tbody>
                    {lowStock.map((p) => (
                        <tr key={p._id}>
                            <td>{p.productName}</td>
                            <td>{p.stock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Top Selling Products</h3>
            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Total Sold</th>
                    </tr>
                </thead>
                <tbody>
                    {topProducts.map((p, i) => (
                        <tr key={i}>
                            <td>{p.productName}</td>
                            <td>{p.totalSold}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Reports;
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
            api.get("/reports/daily-sales"),
            api.get("/reports/monthly-sales"),
            api.get("/reports/inventory"),
            api.get("/reports/low-stock"),
            api.get("/reports/top-selling-products")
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
        <div className="container py-4">
            {/* Header Section */}
            <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom">
                <h2 className="fw-bold text-dark mb-0">Analytics & Reports</h2>
                <button className="btn btn-sm btn-outline-primary fw-semibold" onClick={loadReports}>
                    🔄 Refresh Data
                </button>
            </div>

            {/* SECTION 1: SALES PERFORMANCE */}
            <h4 className="fw-bold text-secondary mb-3 mt-2">📊 Sales Performance</h4>
            <div className="row g-4 mb-5">
                {/* Daily Sales Card */}
                <div className="col-lg-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="card-title fw-semibold text-dark mb-0">Daily Sales</h5>
                        </div>
                        <div className="card-body px-0 pt-2 pb-0">
                            <div className="table-responsive" style={{ maxHeight: "350px" }}>
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light text-uppercase small sticky-top">
                                        <tr>
                                            <th className="ps-4 py-3">Date</th>
                                            <th className="pe-4 py-3 text-end">Total Sales</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {daily.length === 0 ? (
                                            <tr><td colSpan="2" className="text-center text-muted py-4">No daily data available</td></tr>
                                        ) : (
                                           daily.map((d, i) => (
    <tr key={i}>
        <td className="ps-4 fw-medium">
            {d._id.day}/{d._id.month}/{d._id.year}
        </td>

        <td className="pe-4 text-end fw-bold text-success">
            ₹{d.totalSales}
        </td>
    </tr>
))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Monthly Sales Card */}
                <div className="col-lg-6">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="card-title fw-semibold text-dark mb-0">Monthly Sales</h5>
                        </div>
                        <div className="card-body px-0 pt-2 pb-0">
                            <div className="table-responsive" style={{ maxHeight: "350px" }}>
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light text-uppercase small sticky-top">
                                        <tr>
                                            <th className="ps-4 py-3">Month</th>
                                            <th className="pe-4 py-3 text-end">Total Sales</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {monthly.length === 0 ? (
                                            <tr><td colSpan="2" className="text-center text-muted py-4">No monthly data available</td></tr>
                                        ) : (
                                           monthly.map((m, i) => (
    <tr key={i}>
        <td className="ps-4 fw-medium">
            {m._id.month}/{m._id.year}
        </td>

        <td className="pe-4 text-end fw-bold text-success">
            ₹{m.totalSales}
        </td>
    </tr>
))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 2: INVENTORY INSIGHTS */}
            <h4 className="fw-bold text-secondary mb-3">📦 Inventory & Products</h4>
            <div className="row g-4">
                {/* Main Inventory Report Card */}
                <div className="col-xl-7">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="card-title fw-semibold text-dark mb-0">Full Inventory Status</h5>
                        </div>
                        <div className="card-body px-0 pt-2 pb-0">
                            <div className="table-responsive" style={{ maxHeight: "400px" }}>
                                <table className="table table-hover table-striped align-middle mb-0">
                                    <thead className="table-dark text-uppercase small sticky-top">
                                        <tr>
                                            <th className="ps-4 py-3">Product</th>
                                            <th className="py-3">Stock Level</th>
                                            <th className="pe-4 py-3 text-center">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {inventory.length === 0 ? (
                                            <tr><td colSpan="3" className="text-center text-muted py-4">No inventory data available</td></tr>
                                        ) : (
                                            inventory.map((i, index) => {
                                                const isLow = i.stock <= i.minimumStock;
                                                return (
                                                    <tr key={index}>
                                                        <td className="ps-4 fw-medium text-dark">{i.productName}</td>
                                                        <td className="fw-semibold">{i.stock}</td>
                                                        <td className="pe-4 text-center">
                                                            <span className={`badge rounded-pill px-2.5 py-1.5 fs-7 ${
                                                                isLow ? "bg-danger-subtle text-danger" : "bg-success-subtle text-success"
                                                            }`}>
                                                                {isLow ? "⚠️ Low Stock" : "✅ Stable"}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side Column for Quick Highlights */}
                <div className="col-xl-5">
                    <div className="row g-4">
                        {/* Low Stock Alerts Card */}
                        <div className="col-12">
                            <div className="card border-0 shadow-sm border-start border-4 border-danger">
                                <div className="card-header bg-white border-0 pt-3 px-4 d-flex justify-content-between align-items-center">
                                    <h6 className="card-title fw-bold text-danger mb-0">Urgent Low Stock Items</h6>
                                    <span className="badge bg-danger rounded-pill">{lowStock.length} Items</span>
                                </div>
                                <div className="card-body px-0 py-2">
                                    <div className="table-responsive" style={{ maxHeight: "165px" }}>
                                        <table className="table table-sm table-hover align-middle mb-0">
                                            <tbody>
                                                {lowStock.length === 0 ? (
                                                    <tr><td className="text-center text-muted py-3 small">All stock levels are optimal.</td></tr>
                                                ) : (
                                                    lowStock.map((p) => (
                                                        <tr key={p._id}>
                                                            <td className="ps-4 text-dark font-medium small">{p.productName}</td>
                                                            <td className="pe-4 text-end text-danger fw-bold small">{p.stock} left</td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Top Selling Products Card */}
                        <div className="col-12">
                            <div className="card border-0 shadow-sm border-start border-4 border-primary">
                                <div className="card-header bg-white border-0 pt-3 px-4">
                                    <h6 className="card-title fw-bold text-primary mb-0">🔥 Top Selling Products</h6>
                                </div>
                                <div className="card-body px-0 py-2">
                                    <div className="table-responsive" style={{ maxHeight: "165px" }}>
                                        <table className="table table-sm table-hover align-middle mb-0">
                                            <thead className="table-light text-uppercase small">
                                                <tr>
                                                    <th className="ps-4 py-2 text-muted fs-8">Product</th>
                                                    <th className="pe-4 py-2 text-end text-muted fs-8">Units Sold</th>
                                                </tr>
                                            </thead>
                                           <tbody>
    {topProducts.length === 0 ? (
        <tr>
            <td colSpan="2" className="text-center text-muted py-3">
                No product data available
            </td>
        </tr>
    ) : (
        topProducts.map((p, i) => (
            <tr key={i}>
                <td className="ps-4 fw-medium">
                    {i + 1}. {p.productName}
                </td>

                <td className="pe-4 text-end fw-bold">
                    {p.totalSold}
                </td>
            </tr>
        ))
    )}
</tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
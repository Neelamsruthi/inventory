import React, { useEffect, useState } from "react";
import api from "../api/api";

const Purchase = () => {
    const [purchases, setPurchases] = useState([]);

    const [form, setForm] = useState({
        supplier: "",
        invoiceNumber: "",
        purchaseDate: "",
        paymentStatus: "Pending",
        products: [
            {
                product: "",
                quantity: "",
                purchasePrice: ""
            }
        ]
    });

    const [suppliers, setSuppliers] = useState([]);
    const [products, setProducts] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const loadData = async () => {
        const res = await api.get(`/purchases?page=${page}&limit=10`);
        setPurchases(res.data.data);
        setTotalPages(res.data.totalPages);
    };

    const loadDropdowns = async () => {
        const sup = await api.get("/suppliers");
        const pro = await api.get("/products");

        setSuppliers(sup.data.data);
        setProducts(pro.data.data);
    };

    useEffect(() => {
        loadData();
        loadDropdowns();
    }, [page]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleProductChange = (index, e) => {
        const updated = [...form.products];
        updated[index][e.target.name] = e.target.value;
        setForm({ ...form, products: updated });
    };

    const addProductRow = () => {
        setForm({
            ...form,
            products: [
                ...form.products,
                { product: "", quantity: "", purchasePrice: "" }
            ]
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post("/purchases", form);

        setForm({
            supplierId: "",
            invoiceNumber: "",
            purchaseDate: "",
            paymentStatus: "Pending",
            products: [{ productId: "", quantity: "", purchasePrice: "" }]
        });

        loadData();
    };

    return (
        <div className="container py-4">
            {/* Header section */}
            <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom">
                <h2 className="fw-bold text-dark mb-0">Purchase Management</h2>
                <span className="badge bg-primary px-3 py-2 rounded-pill">Manage Orders</span>
            </div>

            {/* Form Section */}
            <div className="card shadow-sm border-0 mb-5">
                <div className="card-header bg-white border-0 pt-4 px-4">
                    <h5 className="card-title fw-semibold text-secondary mb-0">Record New Purchase</h5>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        {/* Primary Meta Fields */}
                        <div className="row g-3 mb-4">
                            <div className="col-md-3">
                                <label className="form-label small text-muted fw-bold text-uppercase">Supplier</label>
                                <select 
                                    className="form-select border-2"
                                    name="supplier"
                                    value={form.supplier} 
                                    onChange={handleChange}
                                >
                                    <option value="">Select Supplier</option>
                                    {suppliers.map((s) => (
                                        <option key={s._id} value={s._id}>
                                            {s.supplierName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label small text-muted fw-bold text-uppercase">Invoice Number</label>
                                <input
                                    className="form-control border-2"
                                    name="invoiceNumber"
                                    value={form.invoiceNumber}
                                    onChange={handleChange}
                                    placeholder="e.g. INV-10024"
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label small text-muted fw-bold text-uppercase">Purchase Date</label>
                                <input
                                    type="date"
                                    className="form-control border-2"
                                    name="purchaseDate"
                                    value={form.purchaseDate}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label small text-muted fw-bold text-uppercase">Payment Status</label>
                                <select 
                                    className="form-select border-2 fw-semibold" 
                                    name="paymentStatus" 
                                    value={form.paymentStatus} 
                                    onChange={handleChange}
                                >
                                    <option value="Pending" className="text-warning fw-bold">⏳ Pending</option>
                                    <option value="Paid" className="text-success fw-bold">✅ Paid</option>
                                </select>
                            </div>
                        </div>

                        {/* Nested Dynamic Product List */}
                        <div className="bg-light rounded p-3 mb-4 border">
                            <h6 className="fw-bold text-muted mb-3 small text-uppercase">Items & Inventory</h6>
                            {form.products.map((p, index) => (
                                <div className="row g-2 mb-2 align-items-center" key={index}>
                                    <div className="col-md-6">
                                        <select
                                            className="form-select form-select-sm"
                                            name="product"
                                            value={p.product}
                                            onChange={(e) => handleProductChange(index, e)}
                                        >
                                            <option value="">Select Product</option>
                                            {products.map((pr) => (
                                                <option key={pr._id} value={pr._id}>
                                                    {pr.productName}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-md-3">
                                        <div className="input-group input-group-sm">
                                            <span className="input-group-text bg-white text-muted">Qty</span>
                                            <input
                                                className="form-control"
                                                name="quantity"
                                                value={p.quantity}
                                                onChange={(e) => handleProductChange(index, e)}
                                                placeholder="0"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-md-3">
                                        <div className="input-group input-group-sm">
                                            <span className="input-group-text bg-white text-muted">$</span>
                                            <input
                                                className="form-control"
                                                name="purchasePrice"
                                                value={p.purchasePrice}
                                                onChange={(e) => handleProductChange(index, e)}
                                                placeholder="Price"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button 
                                type="button" 
                                className="btn btn-sm btn-outline-secondary mt-2 fw-semibold" 
                                onClick={addProductRow}
                            >
                                ＋ Add Item Row
                            </button>
                        </div>

                        {/* Action buttons */}
                        <div className="d-flex justify-content-end">
                            <button type="submit" className="btn btn-primary px-4 py-2 fw-semibold shadow-sm">
                                Save Purchase Record
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Data Table Section */}
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="card-title fw-semibold text-secondary mb-0">Purchase Logs</h5>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover table-striped align-middle mb-0">
                            <thead className="table-dark text-uppercase small">
                                <tr>
                                    <th className="ps-4 py-3">Supplier</th>
                                    <th className="py-3">Invoice</th>
                                    <th className="py-3">Date</th>
                                    <th className="py-3">Total Amount</th>
                                    <th className="pe-4 py-3 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {purchases.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-4">No records found.</td>
                                    </tr>
                                ) : (
                                    purchases.map((p) => (
                                        <tr key={p._id}>
                                            <td className="ps-4 fw-medium text-dark">{p.supplier?.supplierName || "—"}</td>
                                            <td className="text-monospace fw-semibold text-secondary">{p.invoiceNumber}</td>
                                            <td>{p.purchaseDate ? new Date(p.purchaseDate).toLocaleDateString() : "—"}</td>
                                            <td className="fw-bold text-dark">${p.totalAmount}</td>
                                            <td className="pe-4 text-center">
                                                <span className={`badge px-2.5 py-1.5 rounded-sm fs-7 ${
                                                    p.paymentStatus === "Paid" ? "bg-success-subtle text-success border border-success-subtle" : "bg-warning-subtle text-warning border border-warning-subtle"
                                                }`}>
                                                    {p.paymentStatus}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                {/* Pagination Section */}
                <div className="card-footer bg-white border-0 py-3 px-4 d-flex align-items-center justify-content-between">
                    <div className="text-muted small">
                        Showing Page <span className="fw-bold text-dark">{page}</span> of <span className="fw-bold text-dark">{totalPages}</span>
                    </div>
                    <nav>
                        <ul className="pagination pagination-sm mb-0 gap-1">
                            <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                                <button className="page-link rounded px-3" onClick={() => setPage(page - 1)}>
                                    Previous
                                </button>
                            </li>
                            <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                                <button className="page-link rounded px-3" onClick={() => setPage(page + 1)}>
                                    Next
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default Purchase;
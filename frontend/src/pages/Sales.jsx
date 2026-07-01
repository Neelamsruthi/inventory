import React, { useEffect, useState } from "react";
import api from "../api/api";

const Sales = () => {
    const [sales, setSales] = useState([]);

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        customer: "",
        invoiceNumber: "",
        saleDate: "",
        paymentMethod: "Cash",
        discount: 0,
        products: [
            {
                product: "",
                quantity: "",
                sellingPrice: ""
            }
        ]
    });

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const loadSales = async () => {
        const res = await api.get(`/sales?page=${page}&limit=10`);
        setSales(res.data.data);
        setTotalPages(res.data.totalPages);
    };

    const loadDropdowns = async () => {
        const cus = await api.get("/customers");
        const pro = await api.get("/products");

        setCustomers(cus.data.data);
        setProducts(pro.data.data);
    };

    useEffect(() => {
        loadSales();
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

    const addRow = () => {
        setForm({
            ...form,
            products: [
                ...form.products,
                {
                    product: "",
                    quantity: "",
                    sellingPrice: ""
                }
            ]
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await api.post("/sales", form);

        setForm({
            customer: "",
            invoiceNumber: "",
            saleDate: "",
            paymentMethod: "Cash",
            discount: 0,
            products: [
                {
                    product: "",
                    quantity: "",
                    sellingPrice: ""
                }
            ]
        });

        loadSales();
    };

    return (
        <div className="container py-4">
            {/* Page Header */}
            <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom">
                <h2 className="fw-bold text-dark mb-0">Sales Management</h2>
                <span className="badge bg-success px-3 py-2 rounded-pill">Outbound Invoices</span>
            </div>

            {/* Sales Creation Form Card */}
            <div className="card shadow-sm border-0 mb-5">
                <div className="card-header bg-white border-0 pt-4 px-4">
                    <h5 className="card-title fw-semibold text-secondary mb-0">Create New Sale Invoice</h5>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        
                        {/* Meta Fields Grid */}
                        <div className="row g-3 mb-4">
                            <div className="col-md-4">
                                <label className="form-label small text-muted fw-bold text-uppercase">Customer</label>
                                <select
                                    className="form-select border-2"
                                    name="customer"
                                    value={form.customer}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Customer</option>
                                    {customers.map((c) => (
                                        <option key={c._id} value={c._id}>
                                            {c.customerName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-4">
                                <label className="form-label small text-muted fw-bold text-uppercase">Sale Date</label>
                                <input
                                    type="date"
                                    className="form-control border-2"
                                    name="saleDate"
                                    value={form.saleDate}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label small text-muted fw-bold text-uppercase">Payment Method</label>
                                <select 
                                    className="form-select border-2 fw-medium" 
                                    name="paymentMethod" 
                                    value={form.paymentMethod} 
                                    onChange={handleChange}
                                >
                                    <option value="Cash">💵 Cash</option>
                                    <option value="UPI">📱 UPI</option>
                                    <option value="Card">💳 Card</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label small text-muted fw-bold text-uppercase">Invoice Number</label>
                                <input
                                    type="text"
                                    className="form-control border-2"
                                    name="invoiceNumber"
                                    value={form.invoiceNumber}
                                    onChange={handleChange}
                                    placeholder="Invoice Number (e.g. SAL-7492)"
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label small text-muted fw-bold text-uppercase">Discount Applied</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-white border-2 border-end-0 text-muted"></span>
                                    <input
                                        className="form-control border-2 border-start-0"
                                        name="discount"
                                        value={form.discount}
                                        onChange={handleChange}
                                        placeholder="Discount"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Line Items Inventory Segment */}
                        <div className="bg-light rounded p-3 mb-4 border">
                            <h6 className="fw-bold text-muted mb-3 small text-uppercase">Line Items (Products)</h6>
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
                                            <span className="input-group-text bg-white text-muted"></span>
                                            <input
                                                className="form-control"
                                                name="sellingPrice"
                                                value={p.sellingPrice}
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
                                onClick={addRow}
                            >
                                ＋ Add Product Item
                            </button>
                        </div>

                        {/* Submission row */}
                        <div className="d-flex justify-content-end">
                            <button type="submit" className="btn btn-success px-4 py-2 fw-semibold shadow-sm">
                                Save & Process Sale
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Sales Log Table */}
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white border-0 pt-4 px-4">
                    <h5 className="card-title fw-semibold text-secondary mb-0">Historical Sales Ledger</h5>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover table-striped align-middle mb-0">
                            <thead className="table-dark text-uppercase small">
                                <tr>
                                    <th className="ps-4 py-3">Customer</th>
                                    <th className="py-3">Date</th>
                                    <th className="py-3">Total Due</th>
                                    <th className="py-3">Discount Given</th>
                                    <th className="pe-4 py-3 text-center">Method</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sales.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-4">No registered sales entries available.</td>
                                    </tr>
                                ) : (
                                    sales.map((s) => (
                                        <tr key={s._id}>
                                            <td className="ps-4 fw-medium text-dark">{s.customer?.customerName || "—"}</td>
                                            <td>{s.saleDate ? new Date(s.saleDate).toLocaleDateString() : "—"}</td>
                                            <td className="fw-bold text-dark">{s.totalAmount}</td>
                                            <td className="text-danger">-{s.discount}</td>
                                            <td className="pe-4 text-center">
                                                <span className="badge bg-secondary-subtle text-secondary px-2.5 py-1.5 rounded-sm fs-7 fw-semibold">
                                                    {s.paymentMethod}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Table Pagination Controls */}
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

export default Sales;
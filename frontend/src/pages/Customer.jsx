import React, { useEffect, useState } from "react";
import api from "../api/api";

const Customer = () => {
    const [customers, setCustomers] = useState([]);

    const [form, setForm] = useState({
        customerName: "",
        phone: "",
        email: "",
        address: ""
    });

    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const loadCustomers = async () => {
        const res = await api.get(`/customers?page=${page}&limit=10&search=${search}`);
        setCustomers(res.data.data);
        setTotalPages(res.data.totalPages);
    };

    useEffect(() => {
        loadCustomers();
    }, [page, search]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editId) {
            await api.put(`/customers/${editId}`, form);
        } else {
            await api.post("/customers", form);
        }

        setForm({
            customerName: "",
            phone: "",
            email: "",
            address: ""
        });

        setEditId(null);
        loadCustomers();
    };

    const handleEdit = (c) => {
        setForm({
            customerName: c.customerName,
            phone: c.phone,
            email: c.email,
            address: c.address
        });
        setEditId(c._id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this customer?")) return;
        await api.delete(`/customers/${id}`);
        loadCustomers();
    };

    return (
        <div className="container-fluid p-4 bg-light min-vh-100">
            {/* Top Header Block */}
            <div className="row mb-4 align-items-center">
                <div className="col-12 col-md-6">
                    <h2 className="fw-bold text-dark mb-1">Customer Management</h2>
                    <p className="text-muted small mb-0">Track CRM profiles, sales channels, and physical touchpoints</p>
                </div>
                <div className="col-12 col-md-6 mt-3 mt-md-0">
                    <div className="input-group shadow-sm">
                        <span className="input-group-text bg-white border-end-0 border-2">🔍</span>
                        <input
                            type="text"
                            className="form-control border-start-0 border-2 shadow-none py-2"
                            placeholder="Search client index profiles..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="row g-4">
                {/* Form Input Card (Left Stack / Top on Mobile) */}
                <div className="col-12 col-xl-4">
                    <div className="card border-0 shadow-sm rounded-3">
                        <div className={`card-header text-white py-3 ${editId ? 'bg-warning text-dark' : 'bg-primary'}`}>
                            <h5 className="mb-0 fw-bold">{editId ? "✏️ Edit Customer Profile" : "➕ Add New Customer"}</h5>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase">Full Name *</label>
                                    <input
                                        type="text"
                                        className="form-control border-2 shadow-none"
                                        name="customerName"
                                        value={form.customerName}
                                        onChange={handleChange}
                                        placeholder="name"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase">Phone Link *</label>
                                    <input
                                        type="text"
                                        className="form-control border-2 shadow-none"
                                        name="phone"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="987654321"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-control border-2 shadow-none"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="name@gmail.com"
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label small fw-bold text-secondary text-uppercase">Physical Address</label>
                                    <textarea
                                        rows="2"
                                        className="form-control border-2 shadow-none"
                                        name="address"
                                        value={form.address}
                                        onChange={handleChange}
                                        placeholder="Street, City, Zip Code"
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    className={`btn w-100 fw-bold py-2 shadow-sm rounded-2 ${editId ? 'btn-warning text-dark' : 'btn-primary'}`}
                                >
                                    {editId ? "Update Record" : "Save Customer"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Main Directory Table Grid */}
                <div className="col-12 col-xl-8">
                    <div className="card border-0 shadow-sm rounded-3 overflow-hidden bg-white mb-4">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light text-secondary text-uppercase fs-7 border-bottom">
                                    <tr>
                                        <th className="py-3 px-4">Name</th>
                                        <th className="py-3 px-4">Phone</th>
                                        <th className="py-3 px-4">Email</th>
                                        <th className="py-3 px-4">Address</th>
                                        <th className="py-3 px-4 text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-5 text-muted">
                                                No existing client structures mapped to current index parameters.
                                            </td>
                                        </tr>
                                    ) : (
                                        customers.map((c) => (
                                            <tr key={c._id} className="border-bottom-0">
                                                <td className="py-3 px-4 fw-bold text-dark">{c.customerName}</td>
                                                <td className="py-3 px-4 text-muted fw-medium">{c.phone}</td>
                                                <td className="py-3 px-4 text-muted">
                                                    {c.email ? <a href={`mailto:${c.email}`} className="text-decoration-none text-primary">{c.email}</a> : <span className="text-muted opacity-50">—</span>}
                                                </td>
                                                <td className="py-3 px-4 text-secondary text-truncate" style={{ maxWidth: "180px" }}>
                                                    {c.address || <span className="text-muted opacity-50">—</span>}
                                                </td>
                                                <td className="py-3 px-4 text-end">
                                                    <div className="btn-group shadow-sm rounded-2">
                                                        <button 
                                                            className="btn btn-warning btn-sm fw-semibold px-3 text-dark border-0"
                                                            onClick={() => handleEdit(c)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button 
                                                            className="btn btn-danger btn-sm fw-semibold px-3 border-0"
                                                            onClick={() => handleDelete(c._id)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination Elements */}
                    {totalPages > 1 && (
                        <div className="d-flex justify-content-center align-items-center gap-3">
                            <button 
                                className="btn btn-outline-secondary px-3 shadow-sm fw-medium"
                                disabled={page === 1} 
                                onClick={() => setPage(page - 1)}
                            >
                                ← Prev
                            </button>
                            <span className="text-muted fw-semibold bg-white px-3 py-1.5 border rounded shadow-sm">
                                Page <strong className="text-dark">{page}</strong> of {totalPages}
                            </span>
                            <button 
                                className="btn btn-outline-secondary px-3 shadow-sm fw-medium"
                                disabled={page === totalPages} 
                                onClick={() => setPage(page + 1)}
                            >
                                Next →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Customer;
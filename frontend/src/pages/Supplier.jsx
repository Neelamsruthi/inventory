import React, { useEffect, useState } from "react";
import api from "../api/api";

const Supplier = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [form, setForm] = useState({
        supplierName: "",
        phone: "",
        email: "",
        address: "",
        gstNumber: ""
    });
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const loadSuppliers = async () => {
        const res = await api.get(`/suppliers?page=${page}&limit=10&search=${search}`);
        setSuppliers(res.data.data);
        setTotalPages(res.data.totalPages);
    };

    useEffect(() => {
        loadSuppliers();
    }, [page, search]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editId) {
            await api.put(`/suppliers/${editId}`, form);
        } else {
            await api.post("/suppliers", form);
        }

        setForm({
            supplierName: "",
            phone: "",
            email: "",
            address: "",
            gstNumber: ""
        });

        setEditId(null);
        loadSuppliers();
    };

    const handleEdit = (s) => {
        setForm({
            supplierName: s.supplierName,
            phone: s.phone,
            email: s.email,
            address: s.address,
            gstNumber: s.gstNumber
        });
        setEditId(s._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this supplier?")) {
            await api.delete(`/suppliers/${id}`);
            loadSuppliers();
        }
    };

    return (
        <div className="container py-4">
            {/* Top Toolbar Header Section */}
            <div className="row align-items-center mb-4 pb-2 border-bottom g-3">
                <div className="col-md-6">
                    <h2 className="fw-bold text-dark mb-0">Supplier Management</h2>
                    <p className="text-muted small mb-0">Manage and coordinate corporate external product vendors</p>
                </div>
                <div className="col-md-6">
                    <div className="input-group shadow-sm">
                        <span className="input-group-text bg-white border-2 border-end-0 text-muted">🔍</span>
                        <input
                            type="text"
                            className="form-control border-2 border-start-0"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            placeholder="Search suppliers by name, email, or profile..."
                        />
                    </div>
                </div>
            </div>

            {/* Form Section Box */}
            <div className={`card shadow-sm border-0 mb-5 ${editId ? "border-start border-4 border-warning" : ""}`}>
                <div className="card-header bg-white border-0 pt-4 px-4">
                    <h5 className="card-title fw-semibold text-dark mb-0">
                        {editId ? "✏️ Modify Supplier Details" : "➕ Onboard New Supplier"}
                    </h5>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label small text-muted fw-bold text-uppercase">Supplier Name</label>
                                <input 
                                    className="form-control border-2"
                                    name="supplierName" 
                                    value={form.supplierName} 
                                    onChange={handleChange} 
                                    placeholder="Company or Individual Name" 
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-muted fw-bold text-uppercase">GST Identification Number</label>
                                <input 
                                    className="form-control border-2"
                                    name="gstNumber" 
                                    value={form.gstNumber} 
                                    onChange={handleChange} 
                                    placeholder="gst number" 
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-muted fw-bold text-uppercase">Phone Contact</label>
                                <input 
                                    className="form-control border-2"
                                    name="phone" 
                                    value={form.phone} 
                                    onChange={handleChange} 
                                    placeholder="987654321" 
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-muted fw-bold text-uppercase">Email Address</label>
                                <input 
                                    type="email"
                                    className="form-control border-2"
                                    name="email" 
                                    value={form.email} 
                                    onChange={handleChange} 
                                    placeholder="email" 
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label small text-muted fw-bold text-uppercase">Physical Address</label>
                                <input 
                                    className="form-control border-2"
                                    name="address" 
                                    value={form.address} 
                                    onChange={handleChange} 
                                    placeholder="Suite, Street, City, State, ZIP Code" 
                                />
                            </div>
                        </div>

                        {/* Action submission triggers */}
                        <div className="d-flex justify-content-end gap-2 mt-4">
                            {editId && (
                                <button 
                                    type="button" 
                                    className="btn btn-outline-secondary px-4 fw-semibold"
                                    onClick={() => {
                                        setEditId(null);
                                        setForm({ supplierName: "", phone: "", email: "", address: "", gstNumber: "" });
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                            <button 
                                type="submit" 
                                className={`btn px-4 fw-semibold shadow-sm ${editId ? "btn-warning text-dark" : "btn-primary"}`}
                            >
                                {editId ? "Update Supplier Record" : "Save Supplier"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Interactive Data Table View */}
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white border-0 pt-4 px-4">
                    <h5 className="card-title fw-semibold text-secondary mb-0">Active Suppliers Roster</h5>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover table-striped align-middle mb-0">
                            <thead className="table-dark text-uppercase small">
                                <tr>
                                    <th className="ps-4 py-3">Supplier Name</th>
                                    <th className="py-3">Phone</th>
                                    <th className="py-3">Email</th>
                                    <th className="py-3">Address</th>
                                    <th className="py-3">GST No.</th>
                                    <th className="pe-4 py-3 text-end">Management Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {suppliers.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center text-muted py-5">
                                            No matched suppliers found in the registry database.
                                        </td>
                                    </tr>
                                ) : (
                                    suppliers.map((s) => (
                                        <tr key={s._id} className={editId === s._id ? "table-warning" : ""}>
                                            <td className="ps-4 fw-semibold text-dark">{s.supplierName}</td>
                                            <td><span className="text-monospace">{s.phone || "—"}</span></td>
                                            <td>{s.email ? <a href={`mailto:${s.email}`} className="text-decoration-none">{s.email}</a> : "—"}</td>
                                            <td className="text-truncate" style={{ maxWidth: "220px" }}>{s.address || "—"}</td>
                                            <td><span className="badge bg-light text-dark border border-secondary-subtle font-monospace">{s.gstNumber || "—"}</span></td>
                                            <td className="pe-4 text-end">
                                                <div className="btn-group btn-group-sm shadow-xs">
                                                    <button 
                                                        className="btn btn-outline-primary fw-medium" 
                                                        onClick={() => handleEdit(s)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className="btn btn-outline-danger fw-medium" 
                                                        onClick={() => handleDelete(s._id)}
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

                {/* Table Footer Navigation Controls */}
                <div className="card-footer bg-white border-0 py-3 px-4 d-flex align-items-center justify-content-between">
                    <div className="text-muted small">
                        Displaying Page <span className="fw-bold text-dark">{page}</span> of <span className="fw-bold text-dark">{totalPages}</span>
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

export default Supplier;
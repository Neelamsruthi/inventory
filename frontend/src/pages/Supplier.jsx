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
        await api.delete(`/suppliers/${id}`);
        loadSuppliers();
    };

    return (
        <div>
            <h2>Supplier</h2>

            <input
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                }}
                placeholder="Search"
            />

            <form onSubmit={handleSubmit}>
                <input name="supplierName" value={form.supplierName} onChange={handleChange} placeholder="Name" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
                <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
                <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
                <input name="gstNumber" value={form.gstNumber} onChange={handleChange} placeholder="GST" />
                <button>{editId ? "Update" : "Add"}</button>
            </form>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>GST</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {suppliers.map((s) => (
                        <tr key={s._id}>
                            <td>{s.supplierName}</td>
                            <td>{s.phone}</td>
                            <td>{s.email}</td>
                            <td>{s.address}</td>
                            <td>{s.gstNumber}</td>
                            <td>
                                <button onClick={() => handleEdit(s)}>Edit</button>
                                <button onClick={() => handleDelete(s._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div>
                <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
                <span>{page} / {totalPages}</span>
                <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
            </div>
        </div>
    );
};

export default Supplier;
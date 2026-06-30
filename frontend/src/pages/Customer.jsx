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
        await api.delete(`/customers/${id}`);
        loadCustomers();
    };

    return (
        <div>
            <h2>Customer Management</h2>

            <input
                placeholder="Search customer"
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                }}
            />

            <form onSubmit={handleSubmit}>
                <input
                    name="customerName"
                    value={form.customerName}
                    onChange={handleChange}
                    placeholder="Customer Name"
                    required
                />

                <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    required
                />

                <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                />

                <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Address"
                />

                <button type="submit">
                    {editId ? "Update Customer" : "Add Customer"}
                </button>
            </form>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((c) => (
                        <tr key={c._id}>
                            <td>{c.customerName}</td>
                            <td>{c.phone}</td>
                            <td>{c.email}</td>
                            <td>{c.address}</td>
                            <td>
                                <button onClick={() => handleEdit(c)}>Edit</button>
                                <button onClick={() => handleDelete(c._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div>
                <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                    Prev
                </button>

                <span>{page} / {totalPages}</span>

                <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default Customer;
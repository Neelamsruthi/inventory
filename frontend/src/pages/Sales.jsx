import React, { useEffect, useState } from "react";
import api from "../api/api";

const Sales = () => {
    const [sales, setSales] = useState([]);

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        customerId: "",
        saleDate: "",
        paymentMethod: "Cash",
        discount: 0,
        products: [
            {
                productId: "",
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
                { productId: "", quantity: "", sellingPrice: "" }
            ]
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await api.post("/sales", form);

        setForm({
            customerId: "",
            saleDate: "",
            paymentMethod: "Cash",
            discount: 0,
            products: [{ productId: "", quantity: "", sellingPrice: "" }]
        });

        loadSales();
    };

    return (
        <div>
            <h2>Sales Management</h2>

            <form onSubmit={handleSubmit}>
                <select name="customerId" value={form.customerId} onChange={handleChange}>
                    <option value="">Select Customer</option>
                    {customers.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.customerName}
                        </option>
                    ))}
                </select>

                <input
                    type="date"
                    name="saleDate"
                    value={form.saleDate}
                    onChange={handleChange}
                />

                <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                </select>

                <input
                    name="discount"
                    value={form.discount}
                    onChange={handleChange}
                    placeholder="Discount"
                />

                {form.products.map((p, index) => (
                    <div key={index}>
                        <select
                            name="productId"
                            value={p.productId}
                            onChange={(e) => handleProductChange(index, e)}
                        >
                            <option value="">Select Product</option>
                            {products.map((pr) => (
                                <option key={pr._id} value={pr._id}>
                                    {pr.productName}
                                </option>
                            ))}
                        </select>

                        <input
                            name="quantity"
                            value={p.quantity}
                            onChange={(e) => handleProductChange(index, e)}
                            placeholder="Qty"
                        />

                        <input
                            name="sellingPrice"
                            value={p.sellingPrice}
                            onChange={(e) => handleProductChange(index, e)}
                            placeholder="Price"
                        />
                    </div>
                ))}

                <button type="button" onClick={addRow}>
                    + Add Product
                </button>

                <button type="submit">Save Sale</button>
            </form>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Discount</th>
                        <th>Payment</th>
                    </tr>
                </thead>

                <tbody>
                    {sales.map((s) => (
                        <tr key={s._id}>
                            <td>{s.customerId?.customerName}</td>
                            <td>{s.saleDate}</td>
                            <td>{s.totalAmount}</td>
                            <td>{s.discount}</td>
                            <td>{s.paymentMethod}</td>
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

export default Sales;
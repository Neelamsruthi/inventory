import React, { useEffect, useState } from "react";
import api from "../api/api";

const Purchase = () => {
    const [purchases, setPurchases] = useState([]);

    const [form, setForm] = useState({
        supplierId: "",
        invoiceNumber: "",
        purchaseDate: "",
        paymentStatus: "Pending",
        products: [
            {
                productId: "",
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
                { productId: "", quantity: "", purchasePrice: "" }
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
        <div>
            <h2>Purchase Management</h2>

            <form onSubmit={handleSubmit}>
                <select name="supplierId" value={form.supplierId} onChange={handleChange}>
                    <option value="">Select Supplier</option>
                    {suppliers.map((s) => (
                        <option key={s._id} value={s._id}>
                            {s.supplierName}
                        </option>
                    ))}
                </select>

                <input
                    name="invoiceNumber"
                    value={form.invoiceNumber}
                    onChange={handleChange}
                    placeholder="Invoice Number"
                />

                <input
                    type="date"
                    name="purchaseDate"
                    value={form.purchaseDate}
                    onChange={handleChange}
                />

                <select name="paymentStatus" value={form.paymentStatus} onChange={handleChange}>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                </select>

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
                            name="purchasePrice"
                            value={p.purchasePrice}
                            onChange={(e) => handleProductChange(index, e)}
                            placeholder="Price"
                        />
                    </div>
                ))}

                <button type="button" onClick={addProductRow}>
                    + Add Product
                </button>

                <button type="submit">Save Purchase</button>
            </form>

            <table border="1" width="100%">
                <thead>
                    <tr>
                        <th>Supplier</th>
                        <th>Invoice</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {purchases.map((p) => (
                        <tr key={p._id}>
                            <td>{p.supplierId?.supplierName}</td>
                            <td>{p.invoiceNumber}</td>
                            <td>{p.purchaseDate}</td>
                            <td>{p.totalAmount}</td>
                            <td>{p.paymentStatus}</td>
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

export default Purchase;
import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../api";
import toast from "react-hot-toast";

const Product = () => {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [productId, setProductId] = useState("");

    const [image, setImage] = useState(null);

    const [preview, setPreview] = useState("");

    const [formData, setFormData] = useState({
        productName: "",
        productCode: "",
        barcode: "",
        category: "",
        brand: "",
        purchasePrice: "",
        sellingPrice: "",
        stock: "",
        minimumStock: "",
        unit: "",
        description: ""
    });

    const getCategories = async () => {

        try {

            const response = await api.get("/categories");

            setCategories(response.data.data);

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const getProducts = async () => {

        try {

            setLoading(true);

            const response = await api.get("/products", {
                params: {
                    page,
                    search
                }
            });

            setProducts(response.data.data);

            setTotalPages(response.data.totalPages);

        } catch (error) {

            toast.error(error.response?.data?.message);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        getCategories();

    }, []);

    useEffect(() => {

        getProducts();

    }, [page, search]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleImage = (e) => {

        const file = e.target.files[0];

        setImage(file);

        if (file) {

            setPreview(URL.createObjectURL(file));

        }

    };

    const resetForm = () => {

        setProductId("");

        setImage(null);

        setPreview("");

        setFormData({
            productName: "",
            productCode: "",
            barcode: "",
            category: "",
            brand: "",
            purchasePrice: "",
            sellingPrice: "",
            stock: "",
            minimumStock: "",
            unit: "",
            description: ""
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.productName.trim()) {
            return toast.error("Product name is required");
        }

        if (!formData.productCode.trim()) {
            return toast.error("Product code is required");
        }

        if (!formData.category) {
            return toast.error("Select category");
        }

        const data = new FormData();

        data.append("productName", formData.productName);
        data.append("productCode", formData.productCode);
        data.append("barcode", formData.barcode);
        data.append("category", formData.category);
        data.append("brand", formData.brand);
        data.append("purchasePrice", formData.purchasePrice);
        data.append("sellingPrice", formData.sellingPrice);
        data.append("stock", formData.stock);
        data.append("minimumStock", formData.minimumStock);
        data.append("unit", formData.unit);
        data.append("description", formData.description);

        if (image) {

            data.append("image", image);

        }

        try {

            if (productId) {

                await api.put(`/products/${productId}`, data, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                });

                toast.success("Product updated successfully");

            } else {

                await api.post("/products", data, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                });

                toast.success("Product added successfully");

            }

            resetForm();

            getProducts();

            document.getElementById("closeProductModal").click();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const handleEdit = (product) => {

        setProductId(product._id);

        setPreview(
            product.image
                ? `http://localhost:5000/uploads/${product.image}`
                : ""
        );

        setFormData({
            productName: product.productName,
            productCode: product.productCode,
            barcode: product.barcode,
            category: product.category._id,
            brand: product.brand,
            purchasePrice: product.purchasePrice,
            sellingPrice: product.sellingPrice,
            stock: product.stock,
            minimumStock: product.minimumStock,
            unit: product.unit,
            description: product.description
        });

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this product?")) {

            return;

        }

        try {

            await api.delete(`/products/${id}`);

            toast.success("Product deleted");

            getProducts();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };
    return (

    <MainLayout>

        <div className="d-flex justify-content-between align-items-center mb-3">

            <h3>Products</h3>

            <button
                className="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#productModal"
                onClick={resetForm}
            >
                Add Product
            </button>

        </div>

        <div className="row mb-3">

            <div className="col-md-4">

                <input
                    type="text"
                    className="form-control"
                    placeholder="Search Product..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />

            </div>

        </div>

        <div className="table-responsive">

            <table className="table table-bordered table-striped">

                <thead className="table-dark">

                    <tr>

                        <th>#</th>

                        <th>Image</th>

                        <th>Name</th>

                        <th>Code</th>

                        <th>Category</th>

                        <th>Purchase</th>

                        <th>Selling</th>

                        <th>Stock</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        loading ?

                            <tr>

                                <td
                                    colSpan="9"
                                    className="text-center"
                                >
                                    Loading...
                                </td>

                            </tr>

                            :

                            products.length === 0 ?

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="text-center"
                                    >
                                        No Products Found
                                    </td>

                                </tr>

                                :

                                products.map((product, index) => (

                                    <tr key={product._id}>

                                        <td>
                                            {(page - 1) * 10 + index + 1}
                                        </td>

                                        <td>

                                            {
                                                product.image ?

                                                    <img
                                                        src={`http://localhost:5000/uploads/${product.image}`}
                                                        width="60"
                                                        height="60"
                                                        alt=""
                                                        style={{
                                                            objectFit: "cover"
                                                        }}
                                                    />

                                                    :

                                                    "No Image"
                                            }

                                        </td>

                                        <td>
                                            {product.productName}
                                        </td>

                                        <td>
                                            {product.productCode}
                                        </td>

                                        <td>
                                            {product.category?.categoryName}
                                        </td>

                                        <td>
                                            ₹ {product.purchasePrice}
                                        </td>

                                        <td>
                                            ₹ {product.sellingPrice}
                                        </td>

                                        <td>
                                            {product.stock}
                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                data-bs-toggle="modal"
                                                data-bs-target="#productModal"
                                                onClick={() => handleEdit(product)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDelete(product._id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                    }

                </tbody>

            </table>

        </div>

        <div className="d-flex justify-content-center align-items-center mt-3">

            <button
                className="btn btn-secondary me-2"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
            >
                Previous
            </button>

            <span>
                Page {page} of {totalPages}
            </span>

            <button
                className="btn btn-secondary ms-2"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
            >
                Next
            </button>

        </div>
                <div
            className="modal fade"
            id="productModal"
            tabIndex="-1"
        >
            <div className="modal-dialog modal-lg">

                <div className="modal-content">

                    <form onSubmit={handleSubmit}>

                        <div className="modal-header">

                            <h5 className="modal-title">

                                {
                                    productId
                                        ? "Edit Product"
                                        : "Add Product"
                                }

                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                            ></button>

                        </div>

                        <div className="modal-body">

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Product Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="productName"
                                        value={formData.productName}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Product Code
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="productCode"
                                        value={formData.productCode}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Barcode
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="barcode"
                                        value={formData.barcode}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Brand
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="brand"
                                        value={formData.brand}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Category
                                    </label>

                                    <select
                                        className="form-select"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select Category
                                        </option>

                                        {
                                            categories.map(category => (

                                                <option
                                                    key={category._id}
                                                    value={category._id}
                                                >
                                                    {category.categoryName}
                                                </option>

                                            ))
                                        }

                                    </select>

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Unit
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="unit"
                                        value={formData.unit}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Purchase Price
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="purchasePrice"
                                        value={formData.purchasePrice}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Selling Price
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="sellingPrice"
                                        value={formData.sellingPrice}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Stock
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="stock"
                                        value={formData.stock}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Minimum Stock
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        name="minimumStock"
                                        value={formData.minimumStock}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-12 mb-3">

                                    <label className="form-label">
                                        Description
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                    ></textarea>

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Product Image
                                    </label>

                                    <input
                                        type="file"
                                        className="form-control"
                                        accept="image/*"
                                        onChange={handleImage}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    {
                                        preview && (

                                            <img
                                                src={preview}
                                                alt="Preview"
                                                width="120"
                                                height="120"
                                                className="img-thumbnail"
                                                style={{
                                                    objectFit: "cover"
                                                }}
                                            />

                                        )
                                    }

                                </div>

                            </div>

                        </div>

                        <div className="modal-footer">

                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                                id="closeProductModal"
                            >
                                Close
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                {
                                    productId
                                        ? "Update Product"
                                        : "Save Product"
                                }
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    </MainLayout>

);

};

export default Product;
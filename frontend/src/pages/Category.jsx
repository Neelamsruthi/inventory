import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../api";
import toast from "react-hot-toast";

const Category = () => {

    const [categories, setCategories] = useState([]);

    const [categoryName, setCategoryName] = useState("");

    const [categoryId, setCategoryId] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    const [loading, setLoading] = useState(false);

    const getCategories = async () => {

        try {

            setLoading(true);

            const response = await api.get("/categories", {
                params: {
                    page,
                    search
                }
            });

            setCategories(response.data.data);

            setTotalPages(response.data.totalPages);

        } catch (error) {

            toast.error(error.response?.data?.message);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        getCategories();

    }, [page, search]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!categoryName.trim()) {
            return toast.error("Category name is required");
        }

        try {

            if (categoryId) {

                await api.put(`/categories/${categoryId}`, {
                    categoryName
                });

                toast.success("Category updated successfully");

            } else {

                await api.post("/categories", {
                    categoryName
                });

                toast.success("Category added successfully");

            }

            setCategoryName("");

            setCategoryId("");

            getCategories();

            document.getElementById("closeModal").click();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const handleEdit = (category) => {

        setCategoryId(category._id);

        setCategoryName(category.categoryName);

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this category?")) {
            return;
        }

        try {

            await api.delete(`/categories/${id}`);

            toast.success("Category deleted");

            getCategories();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    return (

        <MainLayout>

            <div className="d-flex justify-content-between align-items-center mb-3">

                <h3>Categories</h3>

                <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#categoryModal"
                    onClick={()=>{
                        setCategoryId("");
                        setCategoryName("");
                    }}
                >
                    Add Category
                </button>

            </div>

            <input
                className="form-control mb-3"
                placeholder="Search Category"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>#</th>

                        <th>Name</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        loading ?

                        <tr>

                            <td colSpan="3" className="text-center">
                                Loading...
                            </td>

                        </tr>

                        :

                        categories.map((item,index)=>(

                            <tr key={item._id}>

                                <td>{index+1}</td>

                                <td>{item.categoryName}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        data-bs-toggle="modal"
                                        data-bs-target="#categoryModal"
                                        onClick={()=>handleEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={()=>handleDelete(item._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

            <div className="d-flex justify-content-center">

                <button
                    className="btn btn-secondary me-2"
                    disabled={page===1}
                    onClick={()=>setPage(page-1)}
                >
                    Previous
                </button>

                <span className="mt-2">
                    {page} / {totalPages}
                </span>

                <button
                    className="btn btn-secondary ms-2"
                    disabled={page===totalPages}
                    onClick={()=>setPage(page+1)}
                >
                    Next
                </button>

            </div>

            <div
                className="modal fade"
                id="categoryModal"
            >

                <div className="modal-dialog">

                    <div className="modal-content">

                        <form onSubmit={handleSubmit}>

                            <div className="modal-header">

                                <h5>
                                    {
                                        categoryId
                                        ?
                                        "Edit Category"
                                        :
                                        "Add Category"
                                    }
                                </h5>

                            </div>

                            <div className="modal-body">

                                <input
                                    className="form-control"
                                    placeholder="Category Name"
                                    value={categoryName}
                                    onChange={(e)=>setCategoryName(e.target.value)}
                                />

                            </div>

                            <div className="modal-footer">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    data-bs-dismiss="modal"
                                    id="closeModal"
                                >
                                    Close
                                </button>

                                <button
                                    className="btn btn-primary"
                                >
                                    Save
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

};

export default Category;
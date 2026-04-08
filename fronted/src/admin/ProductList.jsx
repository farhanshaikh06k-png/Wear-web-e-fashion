import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [selected, setSelected] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const loadProducts = async () => {
        setLoading(true);
        try {
            const response = await api.get("/products");
            setProducts(response.data);
            setSelected([]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const deletedProduct = async (id) => {
        const confirm = window.confirm("Are you sure you want to delete this product?");
        if (!confirm) return;

        try {
            await api.delete(`/products/delete/${id}`);
            loadProducts();
        } catch (err) {
            console.error("Error deleting product:", err);
        }
    };

    const toggleSelect = (id) => {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const selectAll = () => {
        if (selected.length === filteredProducts.length) {
            setSelected([]);
        } else {
            setSelected(filteredProducts.map((p) => p._id));
        }
    };

    const deleteSelected = async () => {
        const confirm = window.confirm(
            `Delete ${selected.length} products?`
        );
        if (!confirm) return;

        try {
            await Promise.all(
                selected.map((id) => api.delete(`/products/delete/${id}`))
            );
            loadProducts();
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // 🔍 Search filter
    const filteredProducts = products.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto mt-10 px-4">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-6">

                <h2 className="text-3xl font-bold text-gray-800">
                    Product Dashboard
                </h2>

                <div className="flex gap-3 flex-wrap">

                    <input
                        type="text"
                        placeholder="Search product..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                    />

                    {selected.length > 0 && (
                        <button
                            onClick={deleteSelected}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                        >
                            Delete ({selected.length})
                        </button>
                    )}

                    <Link
                        to="/admin/products/add"
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                    >
                        + Add Product
                    </Link>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white shadow-lg rounded-xl overflow-hidden">

                {loading ? (
                    <div className="text-center py-10 text-gray-500">
                        Loading products...
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        No products found
                    </div>
                ) : (

                    <table className="w-full">

                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3">
                                    <input
                                        type="checkbox"
                                        checked={
                                            selected.length === filteredProducts.length &&
                                            filteredProducts.length > 0
                                        }
                                        onChange={selectAll}
                                    />
                                </th>
                                <th className="p-3 text-left">Title</th>
                                <th className="p-3 text-left">Price</th>
                                <th className="p-3 text-left">Stock</th>
                                <th className="p-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.map((product) => (
                                <tr
                                    key={product._id}
                                    className="border-t hover:bg-gray-50 transition"
                                >
                                    <td className="p-3 text-center">
                                        <input
                                            type="checkbox"
                                            checked={selected.includes(product._id)}
                                            onChange={() => toggleSelect(product._id)}
                                        />
                                    </td>

                                    <td className="p-3 font-medium">
                                        {product.title}
                                    </td>

                                    <td className="p-3 text-green-600 font-semibold">
                                        ₹{product.price}
                                    </td>

                                    <td className="p-3">
                                        {product.stock}
                                    </td>

                                    <td className="p-3 text-center">
                                        <Link
                                            to={`/admin/products/edit/${product._id}`}
                                            className="text-blue-500 mr-4 hover:underline"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => deletedProduct(product._id)}
                                            className="text-red-500 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                )}
            </div>
        </div>
    );
}
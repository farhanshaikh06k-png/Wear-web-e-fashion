import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function AddProduct() {
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.title || !form.price) {
            alert("Title and Price are required!");
            return;
        }

        setLoading(true);

        try {
            await api.post("/products/add", form);
            alert("Product added successfully!");
            navigate("/admin/products");
        } catch (err) {
            console.error("Error adding product:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 px-4">

            <div className="bg-white shadow-xl rounded-2xl p-6 border">

                {/* Header */}
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Add New Product
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Image Preview */}
                    {form.image && (
                        <div className="flex justify-center">
                            <img
                                src={form.image}
                                alt="preview"
                                className="w-40 h-40 object-cover rounded-lg border"
                            />
                        </div>
                    )}

                    {/* Inputs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Title"
                            className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                        />

                        <input
                            name="price"
                            value={form.price}
                            onChange={handleChange}
                            type="number"
                            placeholder="Price"
                            className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                        />

                        <input
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            placeholder="Category"
                            className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                        />

                        <input
                            name="stock"
                            value={form.stock}
                            onChange={handleChange}
                            type="number"
                            placeholder="Stock"
                            className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                        />
                    </div>

                    {/* Image URL */}
                    <input
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        placeholder="Image URL"
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                    />

                    {/* Description */}
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Description"
                        rows="4"
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                    />

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">

                        <button
                            type="button"
                            onClick={() => navigate("/admin/products")}
                            className="w-full sm:w-1/2 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full sm:w-1/2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {loading ? "Adding..." : "Add Product"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}
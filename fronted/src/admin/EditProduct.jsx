import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    stock: "",
  });

  const loadProduct = useCallback(async () => {
    try {
      const res = await api.get("/products");
      const product = res.data.find((p) => p._id === id);

      if (product) {
        setForm(product);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/products/update/${id}`, form);
      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    const confirm = window.confirm("Are you sure you want to delete this product?");
    if (!confirm) return;

    try {
      await api.delete(`/products/delete/${id}`);
      alert("Product deleted successfully!");
      navigate("/admin/products");
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading product...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">

      <div className="bg-white shadow-xl rounded-2xl p-6 border">

        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Edit Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Image Preview */}
          {form.image && (
            <div className="flex justify-center">
              <img
                src={form.image}
                alt="product"
                className="w-40 h-40 object-cover rounded-lg border"
              />
            </div>
          )}

          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title"
              className="border rounded-lg px-3 py-2"
            />

            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              type="number"
              className="border rounded-lg px-3 py-2"
            />

            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="border rounded-lg px-3 py-2"
            />

            <input
              name="stock"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock"
              type="number"
              className="border rounded-lg px-3 py-2"
            />
          </div>

          {/* Image */}
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full border rounded-lg px-3 py-2"
          />

          {/* Description */}
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            rows="4"
            className="w-full border rounded-lg px-3 py-2"
          />

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">

            <button
              type="button"
              onClick={() => navigate("/admin/products")}
              className="w-full sm:w-1/3 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-1/3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Update
            </button>

            <button
              type="button"
              onClick={handleDelete}
              className="w-full sm:w-1/3 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
            >
              Delete
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
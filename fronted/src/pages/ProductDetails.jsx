import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [loading, setLoading] = useState(true);

  const playSound = () => {
    const audio = new Audio("/click.mp3");
    audio.volume = 0.3;
    audio.play();
  };

  const loadProduct = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/products");

      const p = res.data.find((item) => item._id === id);

      if (!p) {
        setProduct(null);
        setLoading(false);
        return;
      }

      setProduct(p);

      setSelectedImage(
        p.images?.length ? p.images[0] : p.image
      );

      const rel = res.data.filter(
        (item) =>
          item.category === p.category &&
          item._id !== p._id
      );

      setRelated(rel);
      setLoading(false);

    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [id, loadProduct]);

  const addToCart = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId) return alert("Please login first");
    if (!selectedSize) return alert("Please select size");

    try {
      playSound();

      const res = await api.post("/cart/add", {
        userId,
        productId: product._id,
        size: selectedSize,
      });

      const total = res.data.cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      localStorage.setItem("cartCount", total);
      window.dispatchEvent(new Event("cartUpdated"));

      alert("Added to cart ✅");

    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-10 text-center text-red-500">
        Product not found
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-6">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-6 grid md:grid-cols-2 gap-8"
      >

        {/* IMAGES */}
        <div>
          <img
            src={selectedImage}
            className="w-full h-[350px] object-contain bg-gray-50 rounded-2xl p-4"
          />

          <div className="flex gap-3 mt-4">
            {(product.images?.length
              ? product.images
              : [product.image]
            ).map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-16 object-contain rounded-lg cursor-pointer border ${
                  selectedImage === img
                    ? "border-black"
                    : "border-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="text-gray-600 mt-2">
            {product.description}
          </p>

          <p className="text-2xl font-bold mt-4">
            ₹{product.price}
          </p>

          {/* SIZE */}
          <div className="mt-5">
            <h3 className="font-semibold mb-2">
              Select Size
            </h3>

            <div className="flex gap-2">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded border transition ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "bg-white hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={addToCart}
            className="mt-6 w-full bg-black text-white py-3 rounded-2xl hover:scale-[1.02] transition"
          >
            Add to Cart 🛒
          </button>
        </div>
      </motion.div>

      {/* RELATED */}
      {related.length > 0 && (
        <div className="max-w-6xl mx-auto mt-10">
          <h2 className="text-xl font-semibold mb-4">
            Similar Products
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((item) => (
              <Link key={item._id} to={`/product/${item._id}`}>
                <div className="bg-white p-3 rounded-2xl shadow hover:shadow-lg transition">
                  <img
                    src={item.image}
                    className="w-full h-32 object-contain bg-gray-50 rounded-xl"
                  />

                  <h3 className="mt-2 text-sm font-semibold line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="font-bold">₹{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
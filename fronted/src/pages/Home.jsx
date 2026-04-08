import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import { useLocation, Link } from "react-router-dom";
import { getUserId } from "../utils/auth";

export default function Home() {
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const userId = getUserId();

  const params = new URLSearchParams(location.search);
  const category = params.get("category") || "";
  const search = params.get("search") || "";

  const loadProducts = useCallback(async () => {
    setLoading(true);

    try {
      const res = await api.get(
        `/products?category=${category}&search=${search}`
      );

      setProducts(res.data || []);
    } catch (err) {
      console.error("Product load error:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const addToCart = async (productId) => {
    if (!userId) return alert("Please login first");

    await api.post("/cart/add", {
      userId,
      productId,
      quantity: 1,
    });

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const addToWishlist = async (productId) => {
    if (!userId) return alert("Please login first");

    await api.post("/wishlist/add", {
      userId,
      productId,
    });

    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  return (
    <div className="bg-white min-h-screen">

      {/* HERO SECTION */}
      <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white">
            Timeless Style. Modern Edge.
          </h1>
          <p className="text-gray-200 mt-6 text-lg">
            Discover premium fashion that defines you
          </p>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl font-bold">Trending Now</h2>

            {search && (
              <p className="text-gray-500 mt-2">
                Search results for: <b>{search}</b>
              </p>
            )}

            {category && !search && (
              <p className="text-gray-500 mt-2 capitalize">
                Category: <b>{category}</b>
              </p>
            )}
          </div>

          <Link to="/" className="text-pink-600 hover:underline">
            Clear Filters
          </Link>
        </div>

        {loading ? (
          <p className="text-center py-20 text-lg">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p className="text-center py-20 text-gray-500">
            No products found
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition overflow-hidden"
              >
                <Link to={`/product/${p._id}`}>
                  <img
                    src={p.image}
                    className="h-80 w-full object-cover hover:scale-105 transition"
                    alt={p.title}
                  />
                </Link>

                <div className="p-4">
                  <h3 className="font-medium line-clamp-2">
                    {p.title}
                  </h3>

                  <p className="text-xl font-semibold mt-2">
                    ₹{p.price}
                  </p>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => addToCart(p._id)}
                      className="flex-1 bg-black text-white py-2 rounded-xl"
                    >
                      Add
                    </button>

                    <button
                      onClick={() => addToWishlist(p._id)}
                      className="border px-3 rounded-xl"
                    >
                      ♡
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
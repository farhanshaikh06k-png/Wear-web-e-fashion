import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [userId, setUserId] = useState(null);

  // SAFE USER LOAD
  const loadUser = () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      setUserId(user?._id || user?.id || null);
    } catch {
      setUserId(null);
    }
  };

  // LOAD WISHLIST
  const loadWishlist = useCallback(async () => {
    if (!userId) return;

    try {
      const { data } = await api.get(`/wishlist/${userId}`);
      setItems(data || []);
    } catch (err) {
      console.log("Wishlist Error:", err?.response?.data || err.message);
    }
  }, [userId]);

  useEffect(() => {
    loadUser();

    window.addEventListener("authChanged", loadUser);
    return () => window.removeEventListener("authChanged", loadUser);
  }, []);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  // REMOVE ITEM
  const removeItem = async (id) => {
    try {
      await api.delete(`/wishlist/${id}`);
      loadWishlist();
    } catch (err) {
      console.log(err);
    }
  };

  // ADD ALL TO CART
  const addAllToCart = async () => {
    if (!userId) return;

    try {
      for (let item of items) {
        await api.post("/cart/add", {
          userId,
          productId: item.productId?._id,
          quantity: 1,
        });
      }

      window.dispatchEvent(new Event("cartUpdated"));
      alert("All items added to cart 🛒");
    } catch (err) {
      console.log(err?.response?.data || err.message);
      alert("Failed to add items ❌");
    }
  };

  // NOT LOGGED IN
  if (!userId) {
    return <div className="p-6">Please login to view wishlist</div>;
  }

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">My Wishlist ❤️</h2>

        {items.length > 0 && (
          <button
            onClick={addAllToCart}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Add All to Cart
          </button>
        )}
      </div>

      {/* EMPTY STATE */}
      {items.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {items.map((item) => (
            <div key={item._id} className="border p-3 rounded shadow">

              <img
                src={item.productId?.image}
                className="h-40 w-full object-cover"
              />

              <h3 className="font-semibold mt-2">
                {item.productId?.title}
              </h3>

              <p>₹{item.productId?.price}</p>

              <button
                onClick={() => removeItem(item._id)}
                className="mt-2 bg-red-500 text-white px-2 py-1 rounded w-full"
              >
                Remove
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}
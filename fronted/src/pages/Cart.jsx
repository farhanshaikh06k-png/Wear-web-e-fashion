import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  const userId =
    localStorage.getItem("userId") ||
    JSON.parse(localStorage.getItem("user"))?._id;

  // LOAD CART (AUTO CLEAN FIXED)
  const loadCart = async () => {
    if (!userId) return;

    try {
      setLoading(true);

      const res = await api.get(`/cart/${userId}`);
      const cartData = res.data || { items: [] };

      // ❌ deleted product detect
      const validItems = cartData.items.filter(
        (item) => item?.productId?._id
      );

      const invalidItems = cartData.items.filter(
        (item) => !item?.productId?._id
      );

      // 🧹 auto remove invalid items from backend
      if (invalidItems.length > 0) {
        await Promise.all(
          invalidItems.map((item) =>
            api.post(`/cart/remove`, {
              userId,
              productId: item.productId || item.productId?._id,
            })
          )
        );
      }

      // ✅ set clean cart
      setCart({ items: validItems });
    } catch (err) {
      console.log("Cart Load Error:", err?.response?.data || err.message);
      setCart({ items: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // REMOVE ITEM
  const removeItem = async (productId) => {
    try {
      await api.post(`/cart/remove`, { userId, productId });

      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log("Remove Error:", err.message);
    }
  };

  // UPDATE QTY
  const updateQty = async (productId, quantity) => {
    if (quantity <= 0) {
      return removeItem(productId);
    }

    try {
      await api.post(`/cart/update`, {
        userId,
        productId,
        quantity,
      });

      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      console.log("Update Error:", err.message);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  if (!cart?.items?.length) {
    return <div className="p-6">Your cart is empty</div>;
  }

  const total = cart.items
    .filter((i) => i?.productId)
    .reduce(
      (sum, item) =>
        sum + (item.productId.price || 0) * item.quantity,
      0
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cart.items.map((item) => {
          if (!item?.productId) return null;

          return (
            <div
              key={item._id}
              className="flex items-center justify-between p-4 border rounded"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.productId.image}
                  className="w-16 h-16 object-cover rounded"
                />

                <div>
                  <h2 className="font-semibold">
                    {item.productId.title}
                  </h2>
                  <p className="text-gray-600">
                    ₹{item.productId.price}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQty(item.productId._id, item.quantity - 1)
                  }
                  className="px-2 bg-gray-200"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQty(item.productId._id, item.quantity + 1)
                  }
                  className="px-2 bg-gray-200"
                >
                  +
                </button>
              </div>

              <p className="font-semibold">
                ₹{(item.productId.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() => removeItem(item.productId._id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="text-right mt-6">
        <h2 className="text-xl font-bold">
          Total: ₹{total.toFixed(2)}
        </h2>
      </div>

      <button
        onClick={() => navigate("/checkout-address")}
        className="w-full bg-blue-500 text-white p-3 rounded mt-4"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
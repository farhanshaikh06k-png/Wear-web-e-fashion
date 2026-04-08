import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import api from "../api/axios";

export default function OrderSuccess() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🎉 effects + fetch order
  useEffect(() => {
    // confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });

    // sound
    const audio = new Audio(
      "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"
    );
    audio.play().catch(() => {});

    // fetch order
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/order/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.error("Order fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchOrder();
  }, [id]);

  const copyOrderId = () => {
    if (id) {
      navigator.clipboard.writeText(id);
      alert("Order ID copied!");
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white border rounded-2xl shadow-lg p-6"
      >

        {/* 🎉 ICON */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 120 }}
          className="text-6xl text-center mb-3"
        >
          🎉
        </motion.div>

        <h1 className="text-2xl font-bold text-green-600 text-center">
          Order Placed Successfully
        </h1>

        <p className="text-gray-600 mt-3 text-center">
          Your order will be delivered soon 🚚
        </p>

        {/* ORDER ID */}
        <div className="mt-5 bg-gray-100 p-3 rounded-lg flex justify-between">
          <span className="text-sm">
            Order ID: <strong>{id}</strong>
          </span>

          <button
            onClick={copyOrderId}
            className="text-blue-600 text-sm"
          >
            Copy
          </button>
        </div>

        {/* ADDRESS */}
        {order?.address && (
          <div className="mt-4 border p-3 rounded">
            <h3 className="font-semibold mb-1">Delivery Address</h3>

            <p>{order.address.fullName}</p>
            <p className="text-sm">
              {order.address.addressLine}, {order.address.city}
            </p>
            <p className="text-sm">
              {order.address.state} - {order.address.pincode}
            </p>
            <p className="text-sm">📞 {order.address.phone}</p>
          </div>
        )}

        {/* ITEMS */}
        {order?.items && (
          <div className="mt-4 border p-3 rounded">
            <h3 className="font-semibold mb-2">Items</h3>

            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm mb-1">
                <span>{item.title} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        )}

        {/* TOTAL */}
        <div className="mt-4 flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{order?.totalAmount || 0}</span>
        </div>

        {/* DELIVERY STATUS */}
        <div className="mt-4 text-sm text-yellow-600 text-center">
          🚚 Expected delivery in 2-3 days
        </div>

        {/* BUTTONS */}
        <div className="mt-6 space-y-3">

          <button
            onClick={() => navigate("/")}
            className="w-full bg-blue-600 text-white py-2 rounded-lg"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate(`/order/${id}`)}
            className="w-full border py-2 rounded-lg"
          >
            View Order
          </button>

        </div>

      </motion.div>
    </div>
  );
}
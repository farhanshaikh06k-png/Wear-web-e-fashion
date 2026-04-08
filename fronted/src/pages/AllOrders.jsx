import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const loadOrders = async () => {
    try {
      const { data } = await api.get("/order/my");
      setOrders(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // ✅ CANCEL ORDER (ADVANCED)
  const cancelOrder = async (orderId) => {
    const confirm = window.confirm("Are you sure you want to cancel this order?");
    if (!confirm) return;

    try {
      setCancellingId(orderId);

      await api.put(`/order/cancel/${orderId}`);

      // instant UI update (no reload)
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId
            ? { ...order, status: "cancelled" }
            : order
        )
      );

    } catch (err) {
      console.log("Cancel error:", err);
      alert("Failed to cancel order");
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "shipped":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "delivered":
        return "bg-green-100 text-green-700 border-green-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const canCancel = (status) => {
    return status === "pending" || status === "processing";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
        <p className="text-gray-500">Track your purchases in real time</p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-center text-gray-500 mt-10">
          Loading orders...
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          No orders found
        </div>
      ) : (
        <div className="max-w-6xl mx-auto space-y-6">

          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-md border hover:shadow-xl transition p-5"
            >

              {/* TOP */}
              <div className="flex justify-between items-center mb-4">

                <div>
                  <p className="text-xs text-gray-500">ORDER ID</p>
                  <p className="font-semibold text-gray-800">
                    #{order._id.slice(-8)}
                  </p>
                </div>

                <div className={`px-3 py-1 text-sm rounded-full border ${getStatusStyle(order.status)}`}>
                  {order.status}
                </div>

              </div>

              {/* PRODUCTS */}
              <div className="space-y-4">
                {order.items?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 border rounded-xl p-3 hover:bg-gray-50 transition"
                  >
                    <img
                      src={item.productId?.image}
                      className="w-20 h-20 object-cover rounded-lg border"
                    />

                    <div className="flex-1">
                      <h2 className="font-semibold text-gray-800">
                        {item.productId?.title}
                      </h2>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-medium text-gray-700">
                        ₹{item.productId?.price} x {item.quantity}
                      </p>
                    </div>

                    <div className="font-bold text-gray-800">
                      ₹{item.productId?.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="mt-5 flex justify-between items-center border-t pt-4">

                <p className="text-sm text-gray-500">
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>

                <p className="text-lg font-bold text-gray-800">
                  Total: ₹{order.totalAmount}
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-4 flex gap-3">

                {canCancel(order.status) && (
                  <button
                    onClick={() => cancelOrder(order._id)}
                    disabled={cancellingId === order._id}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                  >
                    {cancellingId === order._id
                      ? "Cancelling..."
                      : "Cancel Order"}
                  </button>
                )}

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}
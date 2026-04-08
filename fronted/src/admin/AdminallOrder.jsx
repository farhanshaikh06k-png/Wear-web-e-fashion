import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function AdminAllOrder() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 LOAD ORDERS
  const loadOrders = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/admin/orders");
      setOrders(data);
    } catch (err) {
      console.error("Load Orders Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}`, { status });
      loadOrders();
    } catch (err) {
      console.error("Update Error:", err);
    }
  };

  // 🔥 DELETE ORDER
  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await api.delete(`/admin/orders/${id}`);
      loadOrders();
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // 🔍 SEARCH FILTER
  const filteredOrders = orders.filter((o) => {
    const name = o.userId?.name?.toLowerCase() || "";
    const id = o._id.toLowerCase();

    return (
      name.includes(search.toLowerCase()) ||
      id.includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Orders</h2>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search by user or order ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full mb-4 rounded"
      />

      {loading ? (
        <p>Loading orders...</p>
      ) : (
        <table className="w-full border shadow">
          <thead>
            <tr className="bg-gray-200 text-sm">
              <th className="p-2">User</th>
              <th>ID</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  No orders found
                </td>
              </tr>
            ) : (
              filteredOrders.map((o) => (
                <tr key={o._id} className="border-t text-center">
                  {/* 👤 USER */}
                  <td className="p-2">
                    {o.userId?.name || "N/A"}
                  </td>

                  {/* 🆔 ORDER ID */}
                  <td>{o._id.slice(-6)}</td>

                  {/* 💰 TOTAL */}
                  <td>₹{o.totalAmount}</td>

                  {/* 📦 STATUS */}
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-white text-xs ${
                        o.status === "Delivered"
                          ? "bg-green-500"
                          : o.status === "Cancelled"
                          ? "bg-red-500"
                          : o.status === "Shipped"
                          ? "bg-blue-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>

                  {/* ⚙️ ACTIONS */}
                  <td className="space-x-2 p-2">
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateStatus(o._id, e.target.value)
                      }
                      className="border p-1"
                    >
                      <option>Placed</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>

                    <button
                      onClick={() => deleteOrder(o._id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>

                    <Link to={`/admin/orders/view/${o._id}`}>
                      <button className="bg-blue-500 text-white px-2 py-1 rounded">
                        View
                      </button>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
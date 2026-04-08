import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function AdminOrderDetails() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  const loadOrders = async () => {
    try {
      const { data } = await api.get("/admin/orders");
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}`, { status });
      loadOrders();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteOrder = async (id) => {
    if (window.confirm("Delete order?")) {
      await api.delete(`/admin/orders/${id}`);
      loadOrders();
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = orders.filter((o) => {
    const userName = o.userId?.name?.toLowerCase() || "";
    const orderId = o._id.toLowerCase();

    return (
      userName.includes(search.toLowerCase()) ||
      orderId.includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Orders</h2>

      <input
        type="text"
        placeholder="Search by user or order ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 w-full"
      />

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>User</th>
            <th>ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredOrders.map((o) => (
            <tr key={o._id} className="border-t text-center">
              
              <td>{o.userId?.name || "N/A"}</td>

              <td>{o._id.slice(-6)}</td>
              <td>₹{o.totalAmount}</td>
              <td>{o.status}</td>

              <td className="space-x-2">
                <select
                  value={o.status}
                  onChange={(e) =>
                    updateStatus(o._id, e.target.value)
                  }
                >
                  <option>Placed</option>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>

                <button
                  onClick={() => deleteOrder(o._id)}
                  className="bg-red-500 text-white px-2 py-1"
                >
                  Delete
                </button>

               <Link to={`/admin/orders/view/${o._id}`}>
  <button
    onClick={() =>
      console.log("GOING TO:", `/admin/orders/view/${o._id}`)
    }
    className="bg-blue-500 text-white px-2 py-1"
  >
    View
  </button>
</Link>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
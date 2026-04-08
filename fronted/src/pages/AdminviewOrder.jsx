import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function AdminViewOrder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  const loadOrder = async () => {
    try {
      const { data } = await api.get(`/admin/orders/${id}`);
      setOrder(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  if (!order) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 space-y-6">

      {/* 🔙 BACK */}
      <button
        onClick={() => navigate("/admin/orders")}
        className="bg-gray-300 px-3 py-1 rounded"
      >
        Back
      </button>

      <h2 className="text-2xl font-bold">Order Details</h2>

      {/* 👤 USER INFO */}
      <div className="border p-4 rounded">
        <h3 className="font-semibold mb-2">User Info</h3>
        <p><b>Name:</b> {order.userId?.name}</p>
        <p><b>Email:</b> {order.userId?.email}</p>
      </div>

      {/* 📍 ADDRESS */}
      <div className="border p-4 rounded">
        <h3 className="font-semibold mb-2">Shipping Address</h3>
        <p>{order.shippingAddress?.fullName}</p>
        <p>{order.shippingAddress?.address}</p>
        <p>{order.shippingAddress?.city}</p>
        <p>{order.shippingAddress?.postalCode}</p>
        <p>{order.shippingAddress?.phone}</p>
      </div>

      {/* 📦 ORDER INFO */}
      <div className="border p-4 rounded">
        <h3 className="font-semibold mb-2">Order Info</h3>
        <p><b>Order ID:</b> {order._id}</p>
        <p><b>Total:</b> ₹{order.totalAmount}</p>
        <p><b>Status:</b> {order.status}</p>
      </div>

      {/* 🛒 ITEMS */}
      <div className="border p-4 rounded">
        <h3 className="font-semibold mb-4">Ordered Items</h3>

        {order.items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b py-3"
          >
            {/* 🖼️ PRODUCT IMAGE */}
            <img
              src={item.productId?.image}
              alt="product"
              className="w-20 h-20 object-cover border"
            />

            {/* 📄 DETAILS */}
            <div className="flex-1">
              <p className="font-semibold">
                {item.productId?.name}
              </p>
              <p className="text-sm text-gray-500">
                Qty: {item.quantity}
              </p>
              <p className="text-sm text-gray-500">
                Price: ₹{item.price}
              </p>
            </div>

            <p className="font-bold">
              ₹{item.price * item.quantity}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
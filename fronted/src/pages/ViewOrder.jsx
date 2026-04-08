import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function ViewOrder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/order/details/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.log("ORDER FETCH ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-600">Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800">Order not found</h2>
          <p className="text-gray-600 mt-2">The order you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Home
          </button>
          <h1 className="text-3xl font-bold mt-4 text-gray-800">Order Details</h1>
        </div>

        {/* Main Order Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          
          {/* Order Header with Status */}
          <div className="flex justify-between items-center mb-6 pb-6 border-b">
            <div>
              <p className="text-gray-600">Order ID</p>
              <p className="text-2xl font-bold text-gray-800">{order._id}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-600">Status</p>
              <span className={`inline-block px-4 py-2 rounded-full font-semibold ${
                order.status === 'Placed' 
                  ? 'bg-green-100 text-green-800' 
                  : order.status === 'Processing'
                  ? 'bg-blue-100 text-blue-800'
                  : order.status === 'Shipped'
                  ? 'bg-purple-100 text-purple-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {order.status}
              </span>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Items Ordered</h2>
            <div className="space-y-4">
              {order.items && order.items.map((item) => (
                <div key={item._id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                  <img
                    src={item.productId?.image || '/placeholder.jpg'}
                    alt={item.productId?.title || 'Product'}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.productId?.title || 'Product'}</h3>
                    <p className="text-gray-600">Quantity: {item.quantity}</p>
                    <p className="text-gray-600">Unit Price: ₹{item.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">₹{order.totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">FREE</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg">
                <span className="font-bold text-gray-800">Total</span>
                <span className="font-bold text-gray-800">₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-blue-50 rounded-lg p-6 mb-6 border border-blue-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Delivery Address</h2>
            <div className="text-gray-800">
              <p className="font-semibold text-lg">{order.address?.fullName}</p>
              <p className="mt-2">{order.address?.addressLine}</p>
              <p>{order.address?.city}, {order.address?.state} - {order.address?.pincode}</p>
              <p className="mt-2 flex items-center gap-2">
                <span>📞</span>
                {order.address?.phone}
              </p>
            </div>
          </div>

          {/* Payment Method */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg mb-6">
            <span className="text-xl">💳</span>
            <div>
              <p className="text-gray-600">Payment Method</p>
              <p className="font-semibold text-gray-800">{order.paymentMethod || 'COD'}</p>
            </div>
          </div>

          {/* Order Date */}
          <div className="text-gray-600">
            <span>Order placed on: </span>
            <span className="font-semibold">
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold transition"
          >
            Print Order
          </button>
        </div>
      </div>
    </div>
  );
}

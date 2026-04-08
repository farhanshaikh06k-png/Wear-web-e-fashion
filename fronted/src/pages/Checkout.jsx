import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  const userId =
    localStorage.getItem("userId") ||
    JSON.parse(localStorage.getItem("user"))?._id;

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [cart, setCart] = useState({ items: [] });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(true);

  const [newAddress, setNewAddress] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  // redirect if no user
  useEffect(() => {
    if (!userId) navigate("/login");
  }, [userId, navigate]);

  // LOAD DATA
  const fetchData = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);

      const [cartRes, addrRes] = await Promise.all([
        api.get(`/cart/${userId}`),
        api.get(`/address/${userId}`),
      ]);

      const cartData = cartRes.data || { items: [] };

      // ✅ clean cart (remove null productId)
      const validItems = cartData.items.filter(
        (i) => i?.productId?._id
      );

      setCart({ items: validItems });
      setAddresses(addrRes.data || []);

      if (addrRes.data?.length > 0) {
        setSelectedAddress(addrRes.data[0]);
      }
    } catch (err) {
      console.log("Checkout Error:", err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <div className="p-6">Loading...</div>;

  if (!cart?.items?.length) {
    return <div className="p-6">Cart is empty</div>;
  }

  // ✅ SAFE TOTAL
  const total = cart.items
    .filter((i) => i?.productId?._id)
    .reduce(
      (sum, item) =>
        sum + (item.productId.price || 0) * item.quantity,
      0
    );

  // ADD ADDRESS
  const handleAddAddress = async () => {
    try {
      await api.post("/address/add", {
        userId,
        ...newAddress,
      });

      const res = await api.get(`/address/${userId}`);
      setAddresses(res.data || []);

      setNewAddress({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: "",
      });
    } catch (err) {
      console.log(err.message);
    }
  };

  // PLACE ORDER (FIXED)
  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Select address");
      return;
    }

    try {
      const validItems = cart.items
        .filter((i) => i?.productId?._id)
        .map((i) => ({
          productId: i.productId._id,
          quantity: i.quantity,
        }));

      if (validItems.length === 0) {
        alert("Cart is empty");
        return;
      }

      const res = await api.post("/order/place", {
        userId,
        address: selectedAddress._id,
        paymentMethod,
        items: validItems,
        totalAmount: total,
      });

      window.dispatchEvent(new Event("cartUpdated"));
      navigate(`/order-success/${res.data.orderId}`);
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Order failed");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">

      {/* LEFT */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>

        {/* ADD ADDRESS */}
        <div className="border p-4 mb-4">
          <h2 className="font-bold mb-2">Add Address</h2>

          {Object.keys(newAddress).map((key) => (
            <input
              key={key}
              placeholder={key}
              value={newAddress[key]}
              onChange={(e) =>
                setNewAddress({
                  ...newAddress,
                  [key]: e.target.value,
                })
              }
              className="border p-2 w-full mb-2"
            />
          ))}

          <button
            onClick={handleAddAddress}
            className="bg-blue-500 text-white px-4 py-2"
          >
            Save
          </button>
        </div>

        {/* ADDRESSES */}
        {addresses.map((addr) => (
          <div key={addr._id} className="border p-3 mb-2">
            <input
              type="radio"
              checked={selectedAddress?._id === addr._id}
              onChange={() => setSelectedAddress(addr)}
            />
            <span className="ml-2">
              {addr.fullName}, {addr.city}
            </span>
          </div>
        ))}

        {/* PAYMENT */}
        <div className="mt-4">
          {["COD", "UPI", "CARD"].map((m) => (
            <label key={m} className="block">
              <input
                type="radio"
                checked={paymentMethod === m}
                onChange={() => setPaymentMethod(m)}
              />
              {m}
            </label>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="border p-4">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        {cart.items
          .filter((item) => item?.productId?._id)
          .map((item) => (
            <div key={item._id} className="flex justify-between">
              <span>
                {item.productId.title} x {item.quantity}
              </span>
              <span>
                ₹{item.productId.price * item.quantity}
              </span>
            </div>
          ))}

        <hr className="my-3" />

        <h3 className="font-bold">Total: ₹{total}</h3>

        <button
          onClick={placeOrder}
          className="w-full bg-green-600 text-white py-3 mt-4"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
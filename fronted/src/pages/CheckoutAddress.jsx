import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CheckoutAddress() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  // 🔐 USER CHECK
  useEffect(() => {
    const id = localStorage.getItem("userId");

    if (!id) {
      navigate("/login");
      return;
    }

    setUserId(id);
  }, [navigate]);

  // 📦 CHECK EXISTING ADDRESS
  useEffect(() => {
    const check = async () => {
      if (!userId) {
        setChecking(false);
        return;
      }

      try {
        const res = await api.get(`/address/${userId}`);

        if (res.data?.length > 0) {
          navigate("/checkout");
        }
      } catch (err) {
        console.error(err.message);
      } finally {
        setChecking(false);
      }
    };

    check();
  }, [userId, navigate]);

  if (checking) return <div className="p-6">Checking...</div>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveAddress = async () => {
    setError("");

    try {
      setLoading(true);

      await api.post("/address/add", {
        userId,
        ...form,
      });

      navigate("/checkout");
    } catch (err) {
      setError("Failed to save address");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Address</h1>

      {error && <p className="text-red-500">{error}</p>}

      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          value={form[key]}
          onChange={handleChange}
          placeholder={key}
          className="border p-2 w-full mb-2"
        />
      ))}

      <button
        onClick={saveAddress}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Saving..." : "Save Address"}
      </button>
    </div>
  );
}
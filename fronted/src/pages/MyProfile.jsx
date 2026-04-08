import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MyProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }

    try {
      setUser(JSON.parse(storedUser));
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  if (!user) {
    return <div className="p-6 text-gray-600">Loading profile...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-4">My Profile</h1>
        <p className="text-gray-600 mb-6">Manage your account details and view your profile information.</p>

        <div className="space-y-4">
          <div className="rounded-2xl border p-5 bg-gray-50">
            <h2 className="text-lg font-semibold mb-2">Name</h2>
            <p>{user.name || "-"}</p>
          </div>

          <div className="rounded-2xl border p-5 bg-gray-50">
            <h2 className="text-lg font-semibold mb-2">Email</h2>
            <p>{user.email || "-"}</p>
          </div>

          <div className="rounded-2xl border p-5 bg-gray-50">
            <h2 className="text-lg font-semibold mb-2">Role</h2>
            <p>{user.role || "user"}</p>
          </div>

          <div className="rounded-2xl border p-5 bg-gray-50">
            <h2 className="text-lg font-semibold mb-2">User ID</h2>
            <p className="break-all">{user.id || "-"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

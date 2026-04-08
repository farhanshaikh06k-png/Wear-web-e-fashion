import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AdminSidebar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user safely
  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (err) {
      console.log("User parse error:", err);
      setUser(null);
    }
  }, []);

  // Simple admin guard
  useEffect(() => {
    if (user && user.role && user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    window.dispatchEvent(new Event("authChanged"));
    setUser(null);

    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `block rounded-2xl px-4 py-3 text-sm transition ${
      isActive
        ? "bg-black text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-full lg:w-80 bg-white border-r p-6 hidden lg:block">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
          <p className="text-sm text-gray-500 mt-1">
            Only for admin users
          </p>
        </div>

        <div className="mb-8 rounded-3xl border bg-gray-50 p-4">
          <p className="text-xs text-gray-500">Signed in as</p>
          <p className="font-semibold text-gray-900 mt-2">
            {user?.name || "Admin"}
          </p>
          <p className="text-xs text-gray-400 break-all">
            {user?.email || "admin@email.com"}
          </p>
        </div>

        <nav className="space-y-2">
          <NavLink to="/admin/orders" className={linkClass}>
            Orders
          </NavLink>

          <NavLink to="/admin/products" className={linkClass}>
            Product List
          </NavLink>

          <NavLink to="/admin/products/add" className={linkClass}>
            Add Product
          </NavLink>

          <button
            onClick={logout}
            className="w-full text-left rounded-2xl px-4 py-3 text-sm text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Mobile header */}
        <div className="lg:hidden mb-6 rounded-3xl border bg-white p-4">
          <p className="text-sm text-gray-500">Admin Panel</p>
          <p className="font-semibold text-gray-900">
            {user?.name || "Admin"}
          </p>
          <p className="text-xs text-gray-400 break-all">
            {user?.email || "admin@email.com"}
          </p>
        </div>

        <Outlet />
      </main>
    </div>
  );
}
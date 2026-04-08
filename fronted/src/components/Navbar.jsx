import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  const userId = localStorage.getItem("userId");

  // USER
  const loadUser = () => {
    const u = localStorage.getItem("user");
    setUser(u ? JSON.parse(u) : null);
  };

  useEffect(() => {
    loadUser();
    window.addEventListener("authChanged", loadUser);
    return () => window.removeEventListener("authChanged", loadUser);
  }, []);

  // CART
  const loadCart = useCallback(async () => {
    if (!userId) return setCartCount(0);

    const res = await api.get(`/cart/${userId}`);
    const items = res.data?.items || [];

    setCartCount(items.reduce((s, i) => s + (i.quantity || 0), 0));
  }, [userId]);

  useEffect(() => {
    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, [loadCart]);

  // CATEGORIES
  const loadCategories = async () => {
    const res = await api.get("/products");
    const data = res.data || [];
    setCategories([...new Set(data.map((p) => p.category).filter(Boolean))]);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // ✅ SEARCH FIXED
  const handleSearch = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (!query) return;

    navigate(`/?search=${encodeURIComponent(query)}`);
    setSearch("");
    setMenuOpen(false);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setCartCount(0);
    setMenuOpen(false);
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  const isAdmin =
    user?.role === "admin" ||
    user?.email === "farhanshaikh06k@gmail.com";

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b shadow-sm">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-3xl font-bold tracking-tight">
          Wear<span className="text-pink-600">Web</span>
        </Link>

        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-xl mx-8"
        >
          <div className="relative w-full">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search premium fashion..."
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 px-5 pl-12 focus:outline-none focus:border-pink-400"
            />
            <span className="absolute left-5 top-3.5 text-gray-400">🔍</span>
          </div>
        </form>

        {/* RIGHT */}
        <div className="flex items-center gap-6 text-sm md:text-base">

          <Link to="/cart" className="relative text-xl">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-pink-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {user && <Link to="/wishlist">♡</Link>}
          {user && <Link to="/orders">Orders</Link>}

          {isAdmin && (
            <Link to="/admin/orders" className="text-amber-600 font-semibold">
              Admin
            </Link>
          )}

          {!user ? (
            <div className="flex gap-4">
  
  <Link
    to="/login"
    className="px-5 py-2 rounded-full bg-gradient-to-r from-gray-900 to-black text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition"
  >
    Login
  </Link>

  <Link
    to="/signup"
    className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition"
  >
    Signup
  </Link>

</div>
          ) : (
            <button onClick={logout} className="text-red-500">
              Logout
            </button>
          )}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* CATEGORY BAR */}
      <div className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-5 py-3 flex gap-6 overflow-x-auto text-sm">
          <Link to="/" className="hover:text-pink-600">All</Link>

          {categories.map((c) => (
            <Link
              key={c}
              to={`/?category=${c}`}
              className="capitalize hover:text-pink-600 whitespace-nowrap"
            >
              {c}
            </Link>
          ))}
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden border-t px-5 py-5 flex flex-col gap-4 bg-white">

          <form onSubmit={handleSearch}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full border rounded-full py-3 px-5"
            />
          </form>

          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>

          {user && <Link to="/orders">Orders</Link>}
          {user && <Link to="/wishlist">Wishlist</Link>}
          {isAdmin && <Link to="/admin/orders">Admin</Link>}

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          ) : (
            <button onClick={logout} className="text-red-500 text-left">
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useLocation,
  Navigate,
} from "react-router";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./admin/AdminProduct";
import EditProduct from "./admin/EditProduct";
import ProductList from "./admin/ProductList";
import Navbar from "./components/Navbar";
import Adminsidebar from "./components/Adminsidebar";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import CheckoutAddress from "./pages/CheckoutAddress";
import OrderSuccess from "./pages/OrderSuccess";
import Footer from "./pages/Footer";
import ViewOrder from "./pages/ViewOrder";
import AllOrders from "./pages/AllOrders";
import MyProfile from "./pages/MyProfile";
import Wishlist from "./pages/Wishlist";
import AdminAllOrder from "./admin/AdminallOrder";
import AdminViewOrder from "./pages/AdminviewOrder";

function Layout() {
  const location = useLocation();

  const authPages = ["/login", "/signup"];
  const hideLayout = authPages.includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar />}
      
      <Outlet />

      {!hideLayout && <Footer />}
    </>
  );
}

function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.email === "farhanshaikh06k@gmail.com";

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/product/:id", element: <ProductDetails /> },
      { path: "/cart", element: <Cart /> },

      // USER
      { path: "/orders", element: <AllOrders /> },
      { path: "/profile", element: <MyProfile /> },
      { path: "/wishlist", element: <Wishlist /> },

      // CHECKOUT FLOW
      { path: "/checkout", element: <Checkout /> },
      { path: "/checkout-address", element: <CheckoutAddress /> },
      { path: "/order-success/:id", element: <OrderSuccess /> },
      { path: "/order/:id", element: <ViewOrder /> },
      { path: "/address/:userId", element: <CheckoutAddress /> },
    ],
  },

  {
    path: "/admin",
    element: (
      <AdminRoute>
        <Adminsidebar />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/admin/orders" replace /> },
      { path: "orders", element: <AdminAllOrder /> },
      { path: "orders/view/:id", element: <AdminViewOrder /> },
      { path: "products", element: <ProductList /> },
      { path: "products/add", element: <AddProduct /> },
      { path: "products/edit/:id", element: <EditProduct /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
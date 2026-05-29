import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./components/Home";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import EditProduct from "./components/EditProduct";

import About from "./components/About";
import Cart from "./components/Cart";
import Shipping from "./components/Shipping";
import Checkout from "./components/Checkout";
import Wishlist from "./components/Wishlist";

import Login from "./components/Login";
import Logout from "./components/Logout";

import "./App.css";

function App() {

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  return (

    <BrowserRouter>

      {/* ✅ Header */}
      {isLoggedIn && <Header />}

      <Routes>

        {/* ✅ Login */}
        <Route
          path="/login"
          element={
            isLoggedIn
              ? <Navigate to="/home" />
              : <Login />
          }
        />

        {/* ✅ Default */}
        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        {/* ✅ Logout */}
        <Route
          path="/logout"
          element={<Logout />}
        />

        {/* ✅ Home */}
        <Route
          path="/home"
          element={
            isLoggedIn
              ? <Home />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Products */}
        <Route
          path="/products"
          element={
            isLoggedIn
              ? <Products />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Product Details */}
        <Route
          path="/products/:id"
          element={
            isLoggedIn
              ? <ProductDetails />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Edit Product */}
        <Route
          path="/edit/:id"
          element={
            isLoggedIn
              ? <EditProduct />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ About */}
        <Route
          path="/about"
          element={
            isLoggedIn
              ? <About />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Cart */}
        <Route
          path="/cart"
          element={
            isLoggedIn
              ? <Cart />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Shipping */}
        <Route
          path="/shipping"
          element={
            isLoggedIn
              ? <Shipping />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Checkout */}
        <Route
          path="/checkout"
          element={
            isLoggedIn
              ? <Checkout />
              : <Navigate to="/login" />
          }
        />

        {/* ✅ Wishlist */}
        <Route
          path="/wishlist"
          element={
            isLoggedIn
              ? <Wishlist />
              : <Navigate to="/login" />
          }
        />

      </Routes>

      {/* ✅ Footer */}
      {isLoggedIn && <Footer />}

    </BrowserRouter>
  );
}

export default App;
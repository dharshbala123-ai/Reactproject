import "./Header.css";

import {
  Link
} from "react-router-dom";

import {
  FaShoppingCart
} from "react-icons/fa";

import {
  useContext
} from "react";

import {
  CartContext
} from "./CartContext";


function Header() {

  const { cartItems } =
  useContext(CartContext);

  return (

    <nav className="navbar">

      <h1 className="logo">
        FakeStore
      </h1>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/about">
          About
        </Link>

        

<Link to="/logout">
  Login
</Link>
        <Link to="/wishlist">

          Wishlist 

        </Link>

      </div>
      

      <Link
        to="/cart"
        className="cart"
      >

        <FaShoppingCart />

        <span>
          {cartItems.length}
        </span>

      </Link>

      

    </nav>
  );
}

export default Header;
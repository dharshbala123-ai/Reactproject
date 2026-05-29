// Cart.js

import "./Cart.css";

import {
  useContext
} from "react";

import {
  CartContext
} from "./CartContext";

import {
  useNavigate
} from "react-router-dom";

function Cart() {

  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart
  } = useContext(CartContext);

  const totalPrice =
  cartItems.reduce(

    (total, item) =>

      total + item.price,

    0
  );

  return (

    <div className="cart-page">

      <h1>
        Shopping Cart
      </h1>

      {
        cartItems.length === 0
        ?

        <h2 className="empty">

          Cart is Empty

        </h2>

        :

        <div>

          {
            cartItems.map((item) => (

              <div
                className="cart-item"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    ${item.price}
                  </p>

                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >

                  Remove

                </button>

              </div>
            ))
          }

          {/* TOTAL SECTION */}

          <div className="summary">

            <h2>

              Total:
              ${totalPrice.toFixed(2)}

            </h2>

            <button
              onClick={() =>
                navigate("/checkout")
              }
            >

              Buy Now

            </button>

          </div>

        </div>
      }

    </div>
  );
}

export default Cart;
import "./Wishlist.css";

import {
  useContext
} from "react";

import {
  WishlistContext
} from "./WishlistContext";

function Wishlist() {

  const {

    wishlistItems,

    removeFromWishlist

  } = useContext(
    WishlistContext
  );

  return (

    <div className="wishlist-page">

      <h1>
        My Wishlist ❤️
      </h1>

      {
        wishlistItems.length === 0
        ?

        <h2>
          Wishlist Empty
        </h2>

        :

        wishlistItems.map((item) => (

          <div
            className="wishlist-card"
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
                removeFromWishlist(
                  item.id
                )
              }
            >

              Remove

            </button>

          </div>
        ))
      }

    </div>
  );
}

export default Wishlist;
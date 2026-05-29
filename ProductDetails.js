import "./ProductDetails.css";

import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { CartContext } from "./CartContext";
import { WishlistContext } from "./WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState({});
  const [userRating, setUserRating] = useState(4);

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );

      setProduct({
        ...res.data,
        userRating: 4,
      });
    } catch (error) {
      console.log(error);
    }
  };

  // ⭐ rating from API
  const rating = product?.rating?.rate || 0;
  const ratingCount = product?.rating?.count || 0;

  // 🎯 stock (demo logic)
  const inStock = product?.id % 2 === 0;

  // 🎉 discount (fake since API has no original price)
  const originalPrice = product?.price
    ? Math.round(product.price * 1.3)
    : 0;

  const discountPercent = originalPrice
    ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
    : 0;

  return (
    <div className="details-page">

      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-card">

        {/* IMAGE */}
        <div className="image-section">
          <img src={product.image} alt={product.title} />
        </div>

        {/* CONTENT */}
        <div className="content-section">

          <p className="category">{product.category}</p>

          <h1>{product.title}</h1>

          <p className="description">{product.description}</p>

          <h2 className="price">${product.price}</h2>

          {/* ⭐ USER RATING (CLICKABLE) */}
          <div className="rating-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= userRating ? "star active" : "star"}
                onClick={() => setUserRating(star)}
              >
                ⭐
              </span>
            ))}
          </div>

          {/* PRODUCT META */}
          <div className="product-meta">

            <div className="meta-row">
              <span className="rating">
                ⭐ {rating.toFixed(1)} / 5
              </span>

              <span className="reviews">
                ({ratingCount} reviews 👥)
              </span>
            </div>

            <div className="meta-row">
              {inStock ? (
                <span className="stock in">✅ In Stock</span>
              ) : (
                <span className="stock out">❌ Out of Stock</span>
              )}
            </div>

            <div className="meta-row">
              <span className="discount">
                {discountPercent}% OFF 🎉
              </span>
            </div>

          </div>

          {/* BUTTONS */}
          <button
            className="cart-btn"
            onClick={() => {
              addToCart(product);
              alert("Added To Cart Successfully ✓");
            }}
          >
            Add To Cart
          </button>

          <button
            className="wishlist-btn"
            onClick={() => {
              addToWishlist(product);
              alert("Added To Wishlist ❤️");
            }}
          >
            Add To Wishlist ❤️
          </button>

          {role === "admin" && (
            <button
              className="edit-btn"
              onClick={() => navigate(`/edit/${product.id}`)}
            >
              Edit Product ✏️
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
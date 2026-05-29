import "./ProductCard.css";

import { Link } from "react-router-dom";

import {
 FaStar
} from "react-icons/fa";

function ProductCard({ product }) {

  return (

    <div className="card">

      <img
        src={product.image}
        alt={product.title}
      />

      <h2>
        {product.title}
      </h2>

      <p className="price">
        ${product.price}
      </p>

      <p className="rating">

        <FaStar />

        {product.rating.rate}

      </p>

      <Link to={`/products/${product.id}`}>

        <button>
          View Details
        </button>

      </Link>

    </div>
  );
}

export default ProductCard;
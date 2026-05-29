import "./Products.css";

import axios from "axios";

import {
  useEffect,
  useState
} from "react";

import ProductCard from "./ProductCard";
import Loader from "./Loader";

function Products() {

  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("all");

  // ✅ Load Products
  useEffect(() => {

    const storedProducts =
      JSON.parse(localStorage.getItem("products"));

    // ✅ If localStorage has data
    if (storedProducts) {

      setProducts(storedProducts);

      setLoading(false);

    } else {

      getProducts();
    }

  }, []);

  // ✅ Fetch API Products First Time
  const getProducts = async () => {

    try {

      const res = await axios.get(
        "https://fakestoreapi.com/products"
      );

      setProducts(res.data);

      // ✅ Save API data to localStorage
      localStorage.setItem(
        "products",
        JSON.stringify(res.data)
      );

      setLoading(false);

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  // ✅ Search + Filter
  const filteredProducts =
    products.filter((item) => {

      return (

        item.title
          .toLowerCase()
          .includes(search.toLowerCase())

        &&

        (
          category === "all"
          ||
          item.category === category
        )
      );
    });

  return (

    <div className="products-page">

      <h1>
        Trending Products
      </h1>

      {/* ✅ Filters */}
      <div className="filters">

        <input
          type="text"
          placeholder="Search..."
          className="search-bar"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >

          <option value="all">
            All
          </option>

          <option value="men's clothing">
            Men's Clothing
          </option>

          <option value="women's clothing">
            Women's Clothing
          </option>

          <option value="electronics">
            Electronics
          </option>

          <option value="jewelery">
            Jewellery
          </option>

        </select>

      </div>

      {/* ✅ Loader */}
      {
        loading

          ?

          <Loader />

          :

          <div className="products-grid">

            {
              filteredProducts.map((item) => (

                <ProductCard
                  key={item.id}
                  product={item}
                />

              ))
            }

          </div>
      }

    </div>
  );
}

export default Products;
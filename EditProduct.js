import "./EditProduct.css";

import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

function EditProduct() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] =
    useState({
      title: "",
      price: "",
      description: "",
      image: "",
      category: ""
    });

  // ✅ Get Product from localStorage
  useEffect(() => {

    const storedProducts =
      JSON.parse(localStorage.getItem("products"));

    const selectedProduct =
      storedProducts.find(
        (item) => item.id == id
      );

    if (selectedProduct) {

      setProduct(selectedProduct);
    }

  }, [id]);

  // ✅ Handle Input Change
  const handleChange = (e) => {

    setProduct({

      ...product,

      [e.target.name]:
        e.target.value
    });
  };

  // ✅ Update Product
  const handleSubmit = (e) => {

    e.preventDefault();

    const storedProducts =
      JSON.parse(localStorage.getItem("products"));

    const updatedProducts =
      storedProducts.map((item) =>

        item.id == id

          ? product

          : item
      );

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    alert(
      "Product Updated Successfully ✅"
    );

    navigate("/products");
  };

  return (

    <div className="edit-page">

      <form
        className="edit-form"
        onSubmit={handleSubmit}
      >

        <h1>
          Edit Product
        </h1>

        NAME:<input
          type="text"
          name="title"
          value={product.title}
          onChange={handleChange}
          placeholder="Title"
        />

        PRICE:<input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price"
        />

        

      
        DESCRIPTION<textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <button type="submit">
          Update Product
        </button>

      </form>

    </div>
  );
}

export default EditProduct;
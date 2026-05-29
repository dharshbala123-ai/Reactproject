import "./Checkout.css";

import {
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const [formData, setFormData] =
  useState({

    name: "",
    phone: "",
    address: "",
    location: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    alert(
      "Order Placed Successfully ✓"
    );

    navigate("/shipping", {

      state: formData

    });
  };

  return (

    <div className="checkout-page">

      <form
        className="checkout-form"
        onSubmit={handleSubmit}
      >

        <h1>
          Delivery Details
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Enter Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Enter Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <button type="submit">

          Place Order

        </button>

      </form>
  

    </div>
  );
}

export default Checkout;
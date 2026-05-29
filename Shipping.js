import "./Shipping.css";

import {
  useLocation
} from "react-router-dom";

function Shipping() {

  const location = useLocation();

  const data = location.state;

  return (

    <div className="shipping-page">

      <h1>
        Order Tracking
      </h1>

      <div className="address-box">

        <h2>
          Delivery Address
        </h2>

        <p>
          <strong>Name:</strong>
          {" "}
          {data?.name}
        </p>

        <p>
          <strong>Phone:</strong>
          {" "}
          {data?.phone}
        </p>

        <p>
          <strong>Address:</strong>
          {" "}
          {data?.address}
        </p>

        <p>
          <strong>Location:</strong>
          {" "}
          {data?.location}
        </p>

      </div>

      <div className="timeline">

        {/* Ordered */}

        <div className="step active">

          <div className="circle">
            ✓
          </div>

          <h3>
            Ordered
          </h3>

        </div>

        <div className="line active"></div>

        {/* Packed */}

        <div className="step active">

          <div className="circle">
            ✓
          </div>

          <h3>
            Packed
          </h3>

        </div>

        <div className="line active"></div>

        {/* Shipped */}

        <div className="step active">

          <div className="circle">
            ✓
          </div>

          <h3>
            Shipped
          </h3>

        </div>

        <div className="line"></div>

        {/* Out For Delivery */}

        <div className="step">

          <div className="circle">
            4
          </div>

          <h3>
            Out For Delivery
          </h3>

        </div>

        <div className="line"></div>

        {/* Delivered */}

        <div className="step">

          <div className="circle">
            5
          </div>

          <h3>
            Delivered
          </h3>

        </div>

      </div>

    </div>
  );
}

export default Shipping;
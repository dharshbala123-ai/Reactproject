import "./Home.css";

import {
  Link
} from "react-router-dom";

function Home() {

  return (

    <div className="home">

      <div className="overlay">

        <h1>
          Discover Amazing Products
        </h1>

        <p>
          Modern Shopping Experience
        </p>

        <Link to="/products">

          <button>
            Shop Now
          </button>

        </Link>

      </div>

    </div>
  );
}

export default Home;
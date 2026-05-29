import "./About.css";

function About() {

  return (

    <div className="about-page">

      <div className="about-card">

        <h1>
          About FakeStore
        </h1>

        <p>
          FakeStore is a modern React
          E-Commerce web application
          built using Fake Store API.

          Users can search products,
          filter categories and view
          product details beautifully.
        </p>

        <div className="features">

          <div className="feature-box">
            <h3>React JS</h3>
          </div>

          <div className="feature-box">
            <h3>API Integration</h3>
          </div>

          <div className="feature-box">
            <h3>React Router</h3>
          </div>

          <div className="feature-box">
            <h3>Responsive UI</h3>
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;
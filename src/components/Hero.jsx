import travelImage from "../assets/travel-illustration.svg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
       <h1 className="hero-title">
  Travel Smart,
  <br />
  <span>Travel Safe.</span>
</h1>

       <p className="hero-subtitle">
   Wherever the journey takes you,
  <strong> SafeYatra has your back.</strong>
  <br />
  Stay alert, travel smart, and explore every road with confidence. 
</p>

        <div className="hero-buttons">

  <Link to="/emergency-contacts">
    <button className="primary-btn">
      Emergency Support
    </button>
  </Link>

  <Link to="/safety-tips">
    <button className="secondary-btn">
      Explore Features
    </button>
  </Link>

</div>
      </div>

      <div className="hero-image">
        <img
          src={travelImage}
          alt="Travel Safety Illustration"
        />
      </div>
    </section>
  );
}

export default Hero;
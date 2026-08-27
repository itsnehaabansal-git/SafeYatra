import { Link } from "react-router-dom";
import {
  FaRobot,
  FaCloudSun,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaCompass,
  FaUserCircle
} from "react-icons/fa";

function Banner() {
  return (
    <section className="banner">

      <div className="banner-left">

        <h2>
          Your Safety Is Our Priority
        </h2>

        <p>
          SafeYatra helps you travel confidently with AI guidance,
          live weather updates, emergency support and location-based
          assistance.
        </p>

        <div className="banner-buttons">

          <Link to="/explore">
            <button className="banner-btn">
              <FaCompass />
              <span>Start Exploring</span>
            </button>
          </Link>

          <Link to="/profile">
            <button className="profile-btn">
              <FaUserCircle />
              <span>My Profile</span>
            </button>
          </Link>

        </div>

      </div>

      <div className="banner-right">

        <div className="mini-card">

          <div className="mini-icon">
            <FaRobot />
          </div>

          <h3>AI Assistant</h3>

          <p>24/7 Smart Travel Help</p>

        </div>

        <div className="mini-card">

          <div className="mini-icon">
            <FaCloudSun />
          </div>

          <h3>Live Weather</h3>

          <p>Real Time Updates</p>

        </div>

        <div className="mini-card">

          <div className="mini-icon">
            <FaPhoneAlt />
          </div>

          <h3>Emergency</h3>

          <p>Instant Support</p>

        </div>

        <div className="mini-card">

          <div className="mini-icon">
            <FaMapMarkerAlt />
          </div>

          <h3>Nearby Help</h3>

          <p>Hospitals & Police</p>

        </div>

      </div>

    </section>
  );
}

export default Banner;
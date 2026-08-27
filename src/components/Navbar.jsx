import { Link } from "react-router-dom";
import {
  FaHome,
  FaCloudSun,
  FaMapMarkerAlt,
  FaCompass,
  FaRobot,
  FaExclamationTriangle,
  FaUserCircle,
} from "react-icons/fa";

function Navbar() {
  return (
    <nav>
      <h2>SafeYatra</h2>

      <ul>

        <li>
          <Link to="/">
            <FaHome />
            <span>Home</span>
          </Link>
        </li>

        <li>
          <Link to="/weather">
            <FaCloudSun />
            <span>Weather</span>
          </Link>
        </li>

        <li>
          <Link to="/location">
            <FaMapMarkerAlt />
            <span>Location</span>
          </Link>
        </li>

        <li>
          <Link to="/explore">
            <FaCompass />
            <span>Explore</span>
          </Link>
        </li>

        <li>
          <Link to="/ai-assistant">
            <FaRobot />
            <span>AI Assistant</span>
          </Link>
        </li>

        <li>
          <Link to="/emergency-contacts">
            <FaExclamationTriangle />
            <span>Emergency</span>
          </Link>
        </li>

       <Link to="/profile">
   <button className="profile-btn">
       My Profile
   </button>
</Link>

      </ul>
    </nav>
  );
}

export default Navbar;
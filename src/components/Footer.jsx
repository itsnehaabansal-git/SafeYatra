import { FaShieldAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-about">

          <h2> SafeYatra</h2>

          <p>
            Your AI-powered travel safety companion designed to
            make every journey smarter, safer and stress-free.
          </p>

        </div>

        <div className="footer-links">

          <h4>Quick Links</h4>

          <a href="/">Home</a>
          <a href="/explore">Explore</a>
          <a href="/weather">Weather</a>
          <a href="/ai-assistant">AI Assistant</a>

        </div>

        <div className="footer-contact">

          
          <h4>Platform Highlights</h4>

<p>
   AI Travel Assistant
</p>

<p>
    Nearby Essential Services
</p>

<p>
   Emergency Ready
</p>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 SafeYatra • Made by Neha Bansal

      </div>

    </footer>
  );
}

export default Footer;
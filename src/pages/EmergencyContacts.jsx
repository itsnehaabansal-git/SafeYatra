import {
  FaPhoneAlt,
  FaShieldAlt,
  FaAmbulance,
  FaFireExtinguisher,
} from "react-icons/fa";

function EmergencyContacts() {
  return (
    <div className="emergency-page">
      <h1>Emergency Contacts</h1>

      <p className="emergency-subtitle">
        Quick access to important emergency services whenever you need help.
      </p>

      <div className="contact-grid">

        <div className="contact-card">
          <div className="contact-icon">
            <FaPhoneAlt />
          </div>

          <h3>National Emergency</h3>

          <h2>112</h2>

          <p>24×7 emergency response for all situations.</p>

          <a href="tel:112">
            <button className="call-btn">Call Now</button>
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <FaShieldAlt />
          </div>

          <h3>Police</h3>

          <h2>100</h2>

          <p>Contact your nearest police station immediately.</p>

          <a href="tel:100">
            <button className="call-btn">Call Now</button>
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <FaAmbulance />
          </div>

          <h3>Ambulance</h3>

          <h2>108</h2>

          <p>Medical emergency assistance available 24×7.</p>

          <a href="tel:108">
            <button className="call-btn">Call Now</button>
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <FaFireExtinguisher />
          </div>

          <h3>Fire Brigade</h3>

          <h2>101</h2>

          <p>Fire rescue and emergency response services.</p>

          <a href="tel:101">
            <button className="call-btn">Call Now</button>
          </a>
        </div>

      </div>
    </div>
  );
}

export default EmergencyContacts;
import {
  FaSuitcase,
  FaPhoneAlt,
  FaEye,
  FaBoxOpen,
} from "react-icons/fa";

function SafetyTips() {
  return (
    <div className="tips-page">

      <h1>Travel Safety Guide</h1>

      <p className="tips-subtitle">
        Follow these simple tips to make your journey safer and stress-free.
      </p>

      <div className="tips-grid">

        <div className="tip-card">

          <div className="tip-icon">
            <FaSuitcase />
          </div>

          <h3>Plan Your Journey</h3>

          <p>
            Share your travel plans with a trusted family member or friend.
          </p>

        </div>


        <div className="tip-card">

          <div className="tip-icon">
            <FaPhoneAlt />
          </div>

          <h3>Keep Emergency Numbers</h3>

          <p>
            Save important emergency contacts before starting your trip.
          </p>

        </div>


        <div className="tip-card">

          <div className="tip-icon">
            <FaEye />
          </div>

          <h3>Stay Alert</h3>

          <p>
            Avoid isolated places and stay aware of your surroundings.
          </p>

        </div>


        <div className="tip-card">

          <div className="tip-icon">
            <FaBoxOpen />
          </div>

          <h3>Carry Essentials</h3>

          <p>
            Keep your ID, medicines, charger and power bank with you.
          </p>

        </div>


      </div>

    </div>
  );
}

export default SafetyTips;
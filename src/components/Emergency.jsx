import { Link } from "react-router-dom";

function Emergency() {
  return (
    <section className="emergency">

      <h2>Travel With Confidence</h2>

      <p>
        Unexpected situations can happen anywhere.
        SafeYatra keeps emergency support just one click away,
        so you can travel with confidence and peace of mind.
      </p>

      <Link to="/emergency-contacts">
        <button className="emergency-btn">
           Open Emergency Center
        </button>
      </Link>

    </section>
  );
}

export default Emergency;
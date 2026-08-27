import "./explore.css";
import { useState } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaLocationArrow,
  FaExternalLinkAlt,
} from "react-icons/fa";

function Explore() {
  const [search, setSearch] = useState("");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = import.meta.env.VITE_GEOAPIFY_KEY;

  function searchPlaces() {
    if (!search.trim()) {
      alert("Please enter what you want to search.");
      return;
    }

    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try {
        let category = "commercial.shopping_mall";

const value = search.toLowerCase().trim();

if (value === "hotel" || value === "stay") {
  category = "accommodation.hotel";
}
else if (value === "restaurant" || value === "food") {
  category = "catering.restaurant";
}
else if (value === "hospital") {
  category = "healthcare.hospital";
}
else if (value === "mall") {
  category = "commercial.shopping_mall";
}
else if (value === "police") {
  category = "service.police";
}
else if (value === "atm") {
  category = "service.financial.atm";
}
else if (value === "petrol" || value === "petrol pump") {
  category = "service.vehicle.fuel";
}
       const url = `https://api.geoapify.com/v2/places?categories=${category}&filter=circle:${lon},${lat},5000&bias=proximity:${lon},${lat}&limit=12&apiKey=${apiKey}`;

        const response = await fetch(url);

        const data = await response.json();

        setPlaces(data.features || []);
      } catch (error) {
        console.log(error);
        alert("Unable to fetch places.");
      }

      setLoading(false);
    });
  }

  return (
    <div className="explore-page">

      <h1>Explore Nearby Places</h1>

      <p>
        Search hotels, malls, restaurants, hospitals and more around you.
      </p>

      <div className="explore-search">

        <input
          type="text"
          placeholder="hotel, mall, hospital..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={searchPlaces}>
          <FaSearch />
          Search
        </button>

      </div>

      {loading && (
        <h2 style={{ marginTop: "40px" }}>
          Searching nearby places...
        </h2>
      )}

      <div className="explore-grid">

        {places.map((place) => (

          <div
            className="explore-card"
            key={place.properties.place_id}
          >

            <div className="explore-icon">
              <FaLocationArrow />
            </div>

            <h3>
              {place.properties.name || "Unknown Place"}
            </h3>

            <p>
              {place.properties.formatted}
            </p>

            <button
              className="explore-btn"
              onClick={() =>
                window.open(
                  `https://www.google.com/maps/search/?api=1&query=${place.properties.lat},${place.properties.lon}`
                )
              }
            >
              <FaMapMarkerAlt />
              Open in Maps
              <FaExternalLinkAlt />
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Explore;
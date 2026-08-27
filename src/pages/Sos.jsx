function SOS() {
  return (
    <div className="sos-page">
      <h1>Emergency SOS</h1>

      <p>
        In case of emergency, choose one of the options below.
      </p>

      <div className="sos-buttons">

        <a href="tel:112">
          <button className="sos-red">
            Call 112
          </button>
        </a>

        <a
          href="https://www.google.com/maps/search/police+station"
          target="_blank"
          rel="noreferrer"
        >
          <button>
            Nearby Police
          </button>
        </a>

        <a
          href="https://www.google.com/maps/search/hospital"
          target="_blank"
          rel="noreferrer"
        >
          <button>
            Nearby Hospital
          </button>
        </a>

      </div>
    </div>
  );
}

export default SOS;
import { useState } from "react";
import travelMap from "../assets/travelmap.png";

function Location() {

  const [location, setLocation] = useState(null);


  function getLocation() {

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }


    navigator.geolocation.getCurrentPosition(

      (position) => {

        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

      },


      () => {
        alert("Unable to access your location.");
      }

    );

  }


  return (

    <div
      className="location-page"
      style={{
        backgroundImage: `url(${travelMap})`
      }}
    >


      <div className="location-overlay"></div>



      <div className="location-content">


        <h1>Find Your Safe Location</h1>


        <button
          className="location-btn"
          onClick={getLocation}
        >
          Locate Me
        </button>



        {location && (

          <div className="location-card">


            <h2>Your Current Location</h2>



            <div className="coordinates">


              <div>

                <span>Latitude</span>

                <strong>
                  {location.latitude}
                </strong>

              </div>



              <div>

                <span>Longitude</span>

                <strong>
                  {location.longitude}
                </strong>

              </div>


            </div>




            <div className="map-buttons">


              <button
                className="map-btn"
                onClick={() =>
                  window.open(
                    `https://www.google.com/maps/search/hospitals/@${location.latitude},${location.longitude},15z`
                  )
                }
              >
                Nearby Hospitals
              </button>



              <button
                className="map-btn"
                onClick={() =>
                  window.open(
                    `https://www.google.com/maps/search/police+station/@${location.latitude},${location.longitude},15z`
                  )
                }
              >
                Nearby Police Stations
              </button>


            </div>


          </div>

        )}


      </div>


    </div>

  );

}


export default Location;
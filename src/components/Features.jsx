import { Link } from "react-router-dom";

import {
  FaRobot,
  FaMapMarkerAlt,
  FaCloudSun,
  FaShieldAlt,
  FaArrowRight
} from "react-icons/fa";


function Features() {

  const features = [

    {
      icon: <FaShieldAlt />,
      title: "Emergency Assistance",
      description:
        "Need immediate help during your journey? Get quick access to emergency resources with one click.",
      link: "/emergency-contacts",
      button: "Get Emergency Help",
    },


    {
      icon: <FaRobot />,
      title: "AI Assistant",
      description:
        "Get AI-powered travel safety advice anytime during your journey.",
      link: "/ai-assistant",
      button: "Ask AI",
    },


    {
      icon: <FaMapMarkerAlt />,
      title: "Nearby Help",
      description:
        "Locate hospitals and police stations near your current location.",
      link: "/explore",
      button: "Explore",
    },


    {
      icon: <FaCloudSun />,
      title: "Live Weather",
      description:
        "Check real-time weather before you travel safely.",
      link: "/weather",
      button: "View Weather",
    }

  ];


  return (

    <section className="features">

      <h2>
        Everything You Need For A Safe Journey
      </h2>


      <div className="feature-grid">


        {features.map((feature,index)=>(

          <div className="feature-card" key={index}>


            <div className="feature-icon">
              {feature.icon}
            </div>


            <h3>
              {feature.title}
            </h3>


            <p>
              {feature.description}
            </p>



            <Link to={feature.link}>

              <button className="feature-action">

                {feature.button}

                <FaArrowRight />

              </button>

            </Link>


          </div>


        ))}


      </div>


    </section>

  );

}


export default Features;
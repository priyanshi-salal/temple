import React from "react";
import jageshwarImg from "../assets/jageshwar.jpg"; // image assets folder me rakho

function Jageshwar() {
  return (
    <div className="page-section">
      {/* Left side image */}
      <div className="page-image">
        <img src={jageshwarImg} alt="Jageshwar Temple" />
      </div>

      {/* Right side text */}
      <div className="page-text">
        <h2>Jageshwar Temple</h2>
        <p>
          Jageshwar is a sacred Hindu pilgrimage site located in a scenic valley surrounded by dense deodar forests in Almora district. The complex houses over 125 stone temples, making it one of the most important centers of Shaivism in India.
          </p>
    
        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          The Archaeological Survey of India maintains this protected monument. The complex includes famous shrines like Mrityunjaya, Kuber, and Nanda Devi temples. Located at 1,870 meters altitude, visitors enjoy breathtaking mountain views and the spiritual atmosphere. The Jageshwar Monsoon Festival (July-August) and Maha Shivaratri attract thousands of devotees annually.
         </p>
      </div>
    </div>
  );
}

export default Jageshwar;
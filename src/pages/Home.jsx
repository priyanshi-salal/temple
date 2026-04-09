import React from "react";
import almoraImg from "../assets/almora3.png"; // aapki real Almora image

function Home() {
  return (
    <div className="home-section">
      <div className="home-image">
        <img src={almoraImg} alt="Almora Hills" />
      </div>
      <div className="home-text">
        <h1>Welcome to Almora</h1>
        <p>
          Almora, located in Uttarakhand, India, is a beautiful hill town known for its 
          breathtaking views, rich cultural heritage, and ancient temples. 
          Explore the spiritual and historical sites using the sidebar on the left.
        </p>
        <p>
          Enjoy your journey through the temples of Almora!
        </p>
      </div>
    </div>
  );
}

export default Home;
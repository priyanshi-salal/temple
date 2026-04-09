import React from "react";
import almoraImg from "../assets/almora.jpg";function AboutAlmora() {
  return (
    <div className="about-section">
      <div className="about-content">
        <h2>About Almora</h2>
        <p>
          Almora, nestled in the Kumaon Hills of Uttarakhand, is known for its serene landscapes, rich culture, and centuries-old temples. 
          The town offers a peaceful environment for travelers seeking natural beauty and spiritual heritage.
        </p>
        <p>
          Visitors can enjoy breathtaking views of the Himalayas, explore lush green valleys, and experience mesmerizing sunsets over the hills.
        </p>
        <p>
          Almora is rich in culture, with traditional Kumaoni architecture, colorful local markets, and festivals that celebrate the region’s vibrant heritage. 
          It is also a gateway to ancient temples and beautiful viewpoints, making it a favorite destination for both pilgrims and tourists.
        </p>
        <p>
          A visit to Almora is not just sightseeing—it’s an experience of local hospitality, spiritual calm, and connection with nature. 
          Explore the temple gallery to know more about Almora’s heritage.
        </p>
      </div>
      <div className="about-images">
  <img src={almoraImg} alt="Almora View" />
      </div>
    </div>
  );
}

export default AboutAlmora;
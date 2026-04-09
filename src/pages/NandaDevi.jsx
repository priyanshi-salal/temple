import React from "react";
import nandaDeviImg from "../assets/nandadevi.jpg"; // main image
function NandaDevi() {
  return (
    <div className="page-section">
      {/* Left side images */}
      <div className="page-image">
        <img src={nandaDeviImg} alt="Nanda Devi Temple" />
      </div>

      {/* Right side text */}
      <div className="page-text">
        <h2>Nanda Devi Temple</h2>
        <p>
          Nanda Devi Temple, located near Almora in Uttarakhand, is dedicated to Goddess Nanda Devi. 
          It is a spiritual and culturally significant temple in the region.
        </p>
        <p>
          Visitors come here for blessings, to enjoy the peaceful surroundings, and to experience the natural beauty of the Himalayas. 
          The temple is surrounded by hills and forests, making it a serene place for meditation and prayer.
        </p>

        {/* History */}
        <h3>History </h3>
        <p>
          Nanda Devi Temple has been an important center of worship for centuries. According to local legends, 
          Goddess Nanda Devi protects the region and blesses devotees who visit with sincerity. 
          The temple reflects traditional Kumaoni architecture and cultural heritage.
        </p>

        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          The temple attracts pilgrims, nature lovers, and photographers. Visitors can enjoy trekking, nature walks, 
          and exploring the surrounding forests. The serene environment provides a perfect escape from city life.
        </p>

      </div>
    </div>
  );
}

export default NandaDevi;
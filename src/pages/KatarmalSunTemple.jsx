import React from "react";
import katarmalImg from "../assets/katarmal.jpg"; // image ko assets folder me rakho

function KatarmalSunTemple() {
  return (
    <div className="page-section">
      {/* Left side image */}
      <div className="page-image">
        <img src={katarmalImg} alt="Katarmal Sun Temple" />
      </div>

      {/* Right side text */}
      <div className="page-text">
        <h2>Katarmal Sun Temple</h2>
        <p>
          Katarmal Sun Temple is a famous temple complex near Almora in Uttarakhand. 
          It is dedicated to Lord Surya (Sun God) and is known for its beautiful stone carvings 
          and ancient architecture. The temple complex was built in the 9th century.
        </p>
        <p>
          Visitors often come here for sightseeing, photography, and spiritual visits. 
          The temple is surrounded by scenic hills, making it a peaceful place to visit.
        </p>

        {/* History / Architecture */}
        <h3>History & Architecture</h3>
        <p>
          The Katarmal Sun Temple was constructed by the Katyuri kings in the 9th century. 
          It is renowned for its **stone carvings of Hindu deities**, intricate architecture, 
          and unique representation of the Sun God. The temple is a prime example of Kumaoni heritage.
        </p>

        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          The temple attracts pilgrims, history enthusiasts, and photographers. Visitors can explore 
          the main shrine, surrounding smaller temples, and enjoy the **scenic hills and landscapes**.
        </p>
        <p>
          Festivals like **Makar Sankranti** are celebrated here with traditional rituals, attracting many devotees.
        </p>
      </div>
    </div>
  );
}

export default KatarmalSunTemple;
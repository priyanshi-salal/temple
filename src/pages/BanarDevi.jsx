import React from "react";
import banarImg from "../assets/banar-devi.jpg";

function BanarDeviTemple() {
  return (
    <div className="page-section">
      <div className="page-image">
        <img src={banarImg} alt="Banar Devi Temple" />
      </div>
      <div className="page-text">
        <h2>Vindhyavasini Banari Devi Temple</h2>
        <p>
Banari Devi Temple is dedicated to Goddess Vindhyavasini Banari, a powerful incarnation of Shakti. The temple holds immense spiritual significance in the Kumaon region and is revered by devotees seeking blessings and divine protection. 
</p>

        {/* History / Legend */}
        <h3>History</h3>
        <p>
          The temple has been a center of Shakti worship for generations. The goddess is honored with 108 sacred names, each representing her divine powers and manifestations. Local communities have maintained deep devotion to Banari Devi through centuries of tradition.
        </p>

        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          The temple witnesses maximum devotion during Navratri, when special nine-day prayers and rituals are performed. Devotees offer flowers, prasad, and prayers seeking the goddess's blessings. The serene hilltop location surrounded by forests provides a peaceful atmosphere for spiritual contemplation and worship.
        </p>
      </div>
    </div>
  );
}

export default BanarDeviTemple;
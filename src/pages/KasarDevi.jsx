import React from "react";
import kasarDeviImg from "../assets/kasardevi.jpg"; // image assets folder me rakho

function KasarDevi() {
  return (
    <div className="page-section">
      {/* Left side image */}
      <div className="page-image">
        <img src={kasarDeviImg} alt="Kasar Devi Temple" />
      </div>

      {/* Right side text */}
      <div className="page-text">
        <h2>Kasar Devi Temple</h2>
        <p>
          Kasar Devi Temple is a famous hilltop temple near Almora, Uttarakhand, dedicated to Goddess Kasar Devi. 
          The temple offers panoramic views of the surrounding Himalayas and Almora town.
        </p>
        <p>
          Visitors come for spiritual purposes, meditation, and to enjoy the serene environment. 
          Kasar Devi is also known for its historical and cultural significance, attracting many tourists and devotees.
        </p>

        {/* History*/}
        <h3>History</h3>
        <p>
          Kasar Devi Temple dates back several centuries and is known for its **ancient aura and mystical energy**. 
          Many sages, saints, and even famous thinkers like **Swami Vivekananda** have visited this site, making it spiritually important.
        </p>

        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          Visitors can enjoy meditation, trekking, and photography while exploring the serene surroundings. 
          The temple’s hilltop location offers spectacular **sunrise and sunset views** over the Himalayas.
        </p>
        <p>
          Kasar Devi is also popular among travelers seeking peace, spiritual retreats, and a connection with nature.
        </p>
      </div>
    </div>
  );
}

export default KasarDevi;
import React from "react";
import chitaiImg from "../assets/chitai.jpg"; // image assets folder me rakho

function ChitaiTemple() {
  return (
    <div className="page-section">
      {/* Left side image */}
      <div className="page-image">
        <img src={chitaiImg} alt="Chitai Temple" />
      </div>

      {/* Right side text */}
      <div className="page-text">
        <h2>Chitai Temple</h2>
        <p>
Chitai Temple is dedicated to Golu Devta, revered as the 'God of Justice' in Kumaon. The temple is famous for thousands of brass bells hanging throughout the premises, creating a unique spiritual atmosphere.        </p>
      
        {/* History */}
        <h3>History </h3>
        <p>
    history: "Golu Devta is believed to be an incarnation of Lord Shiva's Ganapati avatar. The tradition of writing petitions and offering bells dates back centuries. Devotees write their problems on stamped papers, and when wishes are fulfilled, they return to tie bells as gratitude.",
        </p>

        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          The temple walls and ceiling are covered with bells offered by grateful devotees, creating a mesmerizing sight. Located amidst pine forests, the temple attracts visitors year-round. It is especially approached for legal disputes and justice-related matters. Golu Devta Jayanti sees special celebrations with thousands of devotees gathering to seek blessings.
        </p>
      </div>
    </div>
  );
}

export default ChitaiTemple;
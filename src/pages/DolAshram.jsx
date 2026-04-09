import React from "react";
import dolAshramImg from "../assets/dolashram.jpg"; // image ko assets folder me rakho

function DolAshram() {
  return (
    <div className="page-section">
      {/* Left side image */}
      <div className="page-image">
        <img src={dolAshramImg} alt="Dol Ashram" />
      </div>

      {/* Right side text */}
      <div className="page-text">
        <h2>Dol Ashram</h2>
        <p>
          Dol Ashram is a serene spiritual place in Almora, Uttarakhand, where visitors come for meditation 
          and spiritual retreats. The ashram is surrounded by peaceful hills and forests.
        </p>
        <p>
          It is an ideal spot for those seeking tranquility, yoga, and connection with nature. 
          Many visitors also enjoy photography and nature walks around the ashram.
        </p>

        {/* History*/}
        <h3>History</h3>
        <p>
          Dol Ashram has been a center for meditation and spiritual practice for many decades. 
          It is known for its peaceful environment, attracting both local and international visitors 
          seeking spiritual growth and inner calm.
        </p>

        {/* Tourism Section */}
        <h3>Tourism</h3>
        <p>
          Visitors can participate in meditation sessions, yoga retreats, or simply enjoy nature walks 
          and photography in the serene surroundings. The ashram offers a perfect combination of 
          spiritual experience and natural beauty.
        </p>
        <p>
          It is especially popular among people looking for weekend getaways, spiritual retreats, and 
          peaceful escapes from city life.
        </p>

      </div>
    </div>
  );
}

export default DolAshram;
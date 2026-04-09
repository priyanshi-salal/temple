import React from "react";
import jageshwarImg from "../assets/jageshwar.jpg";
import kasarImg from "../assets/kasardevi.jpg";
import chitaiImg from "../assets/chitai.jpg";
import banarImg from "../assets/banar-devi.jpg";
import dolashramImg from "../assets/dolashram.jpg";
import nandaImg from "../assets/nandadevi.jpg";import katarmalImg from "../assets/katarmal.jpg";

function Gallery() {
  const images = [
    { src: jageshwarImg, alt: "Jageshwar Temple" },
    { src: kasarImg, alt: "Kasar Devi Temple" },
    { src: chitaiImg, alt: "Chitai Temple" },
    { src: banarImg, alt: "Banar Devi Temple" },
    { src: dolashramImg, alt: "Dol Ashram" },
    { src: nandaImg, alt: "Nanda Devi" },
    { src: katarmalImg, alt: "Katarmal Sun Temple" },
  ];

  return (
    <div className="page-content">
      <h2>Temple Gallery</h2>
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img.src} alt={img.alt} />
            <p>{img.alt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
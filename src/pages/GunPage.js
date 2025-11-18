import React from "react";
import gun1 from "../assets/arm.jpg";
import gun2 from "../assets/gun1.webp";
import gun3 from "../assets/gun2.jpg";
import "./GunPage.css"; // We'll create this CSS file next

const guns = [
  { src: gun1, name: "Assault Rifle", desc: "Standard issue rifle for infantry." },
  { src: gun2, name: "Handgun", desc: "Compact sidearm for officers." },
  { src: gun3, name: "Sniper Rifle", desc: "Long-range precision weapon." },
];

const GunGallery = () => {
  return (
    <div className="gun-gallery-container">
      <h2>Gun Gallery</h2>
      <div className="gun-card-list">
        {guns.map((gun, idx) => (
          <div className="gun-card" key={idx}>
            <img src={gun.src} alt={gun.name} className="gun-img" />
            <h3>{gun.name}</h3>
            <p>{gun.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GunGallery;
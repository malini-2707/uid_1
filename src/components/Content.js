import React from "react";
import "./Content.css";

function Content() {
  return (
    <section className="content" id="home">
      <h2>Welcome to Sweet Delights</h2>
      <p>Indulge in our freshly baked pastries, cakes, and desserts made with love.</p>
      <img 
        src="https://i.pinimg.com/736x/9d/23/9b/9d239b0b3b7a0bf09ab41ece55e8f156.jpg" 
        alt="Pastry" 
      />
      <br />
      <button onClick={() => alert("Thank you for visiting Sweet Delights!")}>
        Order Now
      </button>
    </section>
  );
}

export default Content;

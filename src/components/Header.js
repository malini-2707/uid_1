import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <img 
          src="https://i.pinimg.com/736x/bb/2e/18/bb2e185431b78e98fc98efad9f6c13c6.jpg" 
          alt="Sweet Delights Logo" 
          className="logo-img"
        />
        <h1 className="logo-text">Sweet Delights</h1>
      </div>
      <nav>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;

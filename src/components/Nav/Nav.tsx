import React, { useState } from "react";
import "./Nav.css";

const Nav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    "Home",
    "About Us",
    "Academics",
    "Admissions",
    "Student Life",
    "Contact",
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        
       
        <div className="logo">
          <img src="/assets/img/Logo.pngg"/>
        </div>

       
        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          {navItems.map((item, index) => (
            <li key={index}>
              <a href="#">{item}</a>
            </li>
          ))}
        </ul>

        <div
          className={`hamburger ${isOpen ? "open" : ""}`}
  
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  );
};

export default Nav;

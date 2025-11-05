import React from "react";
import { Link, Links } from "react-router-dom";
import "./NavBar.css"; // อย่าลืม import ไฟล์ CSS

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to ='/'>Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/favorites" className="nav-link">Favorites</Link>
      </div>
    </nav>
  );
};

export default NavBar;

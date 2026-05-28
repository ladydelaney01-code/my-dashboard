import React from "react";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">Founder Dashboard</h2>
      <ul className="nav-links">
        <li><a href="#progress">Progress</a></li>
        <li><a href="#tasks">Tasks</a></li>
        <li><a href="#settings">Settings</a></li>
      </ul>
    </nav>
  );
};

export default NavBar;

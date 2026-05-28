import React, { useState } from "react";
import "./ThemeButton.css";

const ThemeButton = () => {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.style.backgroundColor = darkMode ? "white" : "black";
    document.body.style.color = darkMode ? "black" : "silver";
  };

  return (
    <button className="theme-btn" onClick={toggleTheme}>
      {darkMode ? "Switch to Light Mode 🌞" : "Switch to Dark Mode 🌙"}
    </button>
  );
};

export default ThemeButton;

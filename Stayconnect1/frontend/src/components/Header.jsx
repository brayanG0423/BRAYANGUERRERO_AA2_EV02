import React from "react";
import logo from "../imgs/Icono.png";

const Header = () => {
  return (
    <header>
      <div className="logo">
        <img
          src={logo}
          alt="Logo"
        />
        <h1>Stayconnect</h1>
      </div>

      <nav>
        <a href="#">Sign</a>
        <span>|</span>
        <a href="#">Log</a>
      </nav>
    </header>
  );
};

export default Header;

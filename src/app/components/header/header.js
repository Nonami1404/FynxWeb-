import { useEffect } from "react";
import "./header.css";

function Header() {
  useEffect(() => {
    const timer = setTimeout(() => {
      document.getElementById("loadingScreen").classList.add("hidden");
    }, 1000); // 1 секунда и загрузка пропадает

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="body">
      <div className="bg-pattern"></div>

      <div className="loading-screen" id="loadingScreen">
        <div className="loading-dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>

      <header className="header" id="header">
        <div className="container">
          <nav className="nav">
            <a href="#home" className="logo">Fynx</a>
            <ul className="nav-menu" id="navMenu">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
            <div className="menu-toggle" id="menuToggle">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
}

export default Header;

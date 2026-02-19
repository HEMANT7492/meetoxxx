import React, { useState, useEffect } from "react";

import { Link } from "react-router-dom";
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  
  return (
    <>
      {/* ===== HEADER ===== */}
      <header className={`main-header ${menuOpen ? "hide-header" : ""}`}>
        <div className="container">
          <div className="header-inner">

            {/* LOGO */}
            <div className="logo">
              <img src="WhatsApp_Image_2025-12-26_at_6.09.03_PM-removebg-preview (2).png" alt="logo" />
            </div>

            {/* DESKTOP NAV */}
            <nav className="nav-menu">
              <ul>
         <li><a href="/">Home</a></li>
          <li><Link to="/About">About</Link></li>
                  <li><Link to="https://play.google.com/store/apps/details?id=com.givni.meetoxxx">Join us</Link></li>
     
            <li><Link to="/Rev">Review</Link></li>
        <li><Link to="/FAQ">FAQ</Link></li>
                <li><Link to="/Signup">Blog</Link></li>
              </ul>
            </nav>

            {/* RIGHT ACTIONS */}
            <div className="btn-login">
          <li><Link to="/Login">Login</Link></li>

              <div className="hamburger" onClick={() => setMenuOpen(true)}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* OVERLAY */}
      {menuOpen && (
        <div className="nav-overlay" onClick={() => setMenuOpen(false)}></div>
      )}

      {/* ===== MOBILE NAV ===== */}
      <nav className={`mobile-nav ${menuOpen ? "active" : ""}`}>
        <ul>
          <li><a href="/">Home</a></li>
          <li><Link to="/About">About</Link></li>
                  <li><Link to="https://play.google.com/store/apps/details?id=com.givni.meetoxxx">Join us</Link></li>
     
            <li><Link to="/Rev">Review</Link></li>
             <li><Link to="/FAQ">FAQ</Link></li>
       <li><Link to="https://meetoxx.com/blogs?page=4">Blog</Link></li>

          {/* MOBILE LOGIN REGISTER */}
          <a href="/login" className="btn-login mobile-btn">Login</a>
          <a href="/signup" className="btn-register mobile-btn">Register</a>
        </ul>
      </nav>
      
    </>
  );
};

export default Header;

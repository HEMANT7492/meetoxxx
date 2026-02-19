import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const SidebarLayout = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  /* ========= REMOVE WHITE GAP ========= */
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
  }, []);

  /* ========= SCROLL LOCK ========= */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  /* ========= AUTH CHECK ========= */
  useEffect(() => {
    const userData = localStorage.getItem("user");
    const token = localStorage.getItem("authToken");

    if (!userData || !token) {
      navigate("/login");
      return;
    }

    try {
      setUser(JSON.parse(userData));
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  /* ========= LOGOUT ========= */
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    navigate("/Home");
  };

  if (!user) return null;

  return (
    <>
      {/* ========= TOP BAR ========= */}
      <div style={styles.topbar}>
        <div style={styles.menuBtn} onClick={() => setOpen(true)}>
          ☰
        </div>

     <Link to="/Home2" onClick={() => setOpen(false)}>
        <img
          src="WhatsApp_Image_2025-12-26_at_6.09.03_PM-removebg-preview (2).png"
          alt="logo"
          style={styles.logo}
        />
     </Link>
      </div>

      {/* ========= OVERLAY ========= */}
      {open && (
        <div style={styles.overlay} onClick={() => setOpen(false)} />
      )}

      {/* ========= SIDEBAR ========= */}
      <div
        style={{
          ...styles.sidebar,
          transform: open ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        <div style={styles.closeBtn} onClick={() => setOpen(false)}>
          ✕
        </div>

        <ul style={styles.menu}>
          <li><Link style={styles.link} to="/Home2" onClick={()=>setOpen(false)}>Home</Link></li>
          <li><Link style={styles.link} to="/Discover" onClick={()=>setOpen(false)}>Discover</Link></li>
          <li><Link style={styles.link} to="/Near" onClick={()=>setOpen(false)}>Near me</Link></li>
          <li><Link style={styles.link} to="/Match" onClick={()=>setOpen(false)}>Match</Link></li>
          <li><Link style={styles.link} to="/Message" onClick={()=>setOpen(false)}>Message</Link></li>
          <li><Link style={styles.link} to="/Search" onClick={()=>setOpen(false)}>Find Friend</Link></li>
          <li><Link style={styles.link} to="/Dashboard" onClick={()=>setOpen(false)}>Dashboard</Link></li>

          <li>
            <button style={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

/* ========= STYLES ========= */

const styles = {
  topbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    background: "#fff",
    display: "flex",
    alignItems: "center",
gap: 20,
    padding: "0 15px",
    zIndex: 1000,
  },

  menuBtn: {
    fontSize: 26,

    cursor: "pointer",
 
    color: "black",
  },

  logo: {
    height: 70,
    objectFit: "contain",
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    zIndex: 998,
  },

  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: 260,
    height: "100%",
    // background: "#1c1c1c",
    background: "white",
    
    zIndex: 999,
    transition: "0.35s ease",
    paddingTop: 70,
  },

  closeBtn: {
    position: "absolute",
    top: 15,
    right: 18,
    fontSize: 22,

    cursor: "pointer",
  },

  menu: {
    listStyle: "none",
    padding: 20,
    margin: 0,
 
    display: "flex",
    flexDirection: "column",
    gap: 18,
  
  },

  link: {

    textDecoration: "none",
    fontSize: 16,
    fontWeight: 500,
       color: "black",
  },

  logoutBtn: {
    marginTop: 20,
    width: "100%",
    background: "#ff4d4d",
    border: "none",
    padding: 12,
    color: "#fff",
    borderRadius: 6,
    cursor: "pointer",
  },
};

export default SidebarLayout;

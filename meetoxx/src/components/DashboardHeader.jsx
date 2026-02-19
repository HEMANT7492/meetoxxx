import React from "react";
// import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";

export default function DashboardHeader() {
  // const navigate = useNavigate();

  // const handleLogout = () => {
  //   localStorage.removeItem("user");
  //   localStorage.removeItem("authToken");
  //   navigate("/login");
  // };

  return (
    <div style={styles.topBar}>
      {/* <div style={styles.container}>
        <h2 style={styles.title}>📱 Meetoxx Dashboard</h2>
        <button 
          onClick={handleLogout}
          style={styles.logoutBtn}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#c0392b'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#e74c3c'}
        >
          <FaSignOutAlt style={{ marginRight: "8px" }} />
          Logout
        </button>
      </div> */}
    </div>
  );
}

const styles = {
  topBar: {
    backgroundColor: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    padding: "15px 0",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    margin: 0,
    color: "#667eea",
    fontSize: "20px",
  },
  logoutBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "background 0.3s",
  },
};

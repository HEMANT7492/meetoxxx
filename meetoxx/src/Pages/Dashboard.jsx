import React, { useState, useEffect } from "react";
import Navv from "./Navv";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orientationInput, setOrientationInput] = useState('');
  const [orientations, setOrientations] = useState([]);
  const [editingOrientations, setEditingOrientations] = useState(false);
  const [showTypeEditing, setShowTypeEditing] = useState(false);
  const [showTypeInput, setShowTypeInput] = useState('');
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    const authToken = localStorage.getItem("authToken");
    if (!userData || !authToken) {
      navigate("/login");
      return;
    }
    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      fetchUserSettings(parsedUser.id);
    } catch (err) {
      navigate("/login");
    }
  }, [navigate]);

  const fetchUserSettings = async (userId) => {
    try {
      setLoading(true);
      const response = await axios.get(API_ENDPOINTS.GET_USER_SETTINGS(userId));
      if (response.data.status === 1) {
        setSettings(response.data.data);
        if (response.data.data.sexualOrientations?.length > 0) {
          setOrientations(response.data.data.sexualOrientations);
        }
        if (!response.data.data.showUserType) {
          try {
            const st = await axios.get(API_ENDPOINTS.GET_SHOW_TYPE(userId));
            if (st.data?.status === 1) {
              setSettings(prev => ({ ...prev, showUserType: st.data.data }));
            }
          } catch (e) {}
        }
      }
    } catch (error) {
      console.error("Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrientation = (e) => {
    e.preventDefault();
    if (orientationInput.trim()) {
      setOrientations([...orientations, { orientation: orientationInput.trim() }]);
      setOrientationInput('');
    }
  };

  const handleRemoveOrientation = (index) => {
    setOrientations(orientations.filter((_, i) => i !== index));
  };

  const handleSaveOrientations = async () => {
    try {
      const payload = orientations.map(o => ({ userId: user.id, orientation: o.orientation || o }));
      const response = await axios.post(API_ENDPOINTS.UPDATE_SEXUAL_ORIENTATIONS(user.id), payload);
      if (response.data.status === 1) {
        setEditingOrientations(false);
        fetchUserSettings(user.id);
        alert("Sexual orientations updated successfully! ✅");
      } else {
        alert("Failed to update orientations");
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  const handleSaveShowType = async () => {
    if (!showTypeInput.trim()) return alert('Please enter a type');
    try {
      const payload = { userId: user.id, type: showTypeInput.trim() };
      const res = await axios.post(API_ENDPOINTS.UPDATE_SHOW_TYPE, payload);
      if (res.data?.status === 1) {
        setShowTypeEditing(false);
        setSettings(prev => ({ ...prev, showUserType: { userId: user.id, type: showTypeInput.trim() } }));
        alert('Show type updated');
      } else {
        alert('Failed to update show type');
      }
    } catch (e) {
      alert('Error updating show type');
    }
  };

  if (!user || loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0a1628',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Syne', sans-serif"
      }}>
        <div style={{ textAlign: 'center', color: '#00f5c4' }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            border: '3px solid rgba(0,245,196,0.2)',
            borderTop: '3px solid #00f5c4',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }} />
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Loading your profile...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .dash-root {
          min-height: 100vh;
          background: #060d1a;
          font-family: 'DM Sans', sans-serif;
          color: #e8eef6;
          overflow-x: hidden;
        }

        /* ── BACKGROUND MESH ── */
        .dash-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .dash-bg::before {
          content: '';
          position: absolute;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,245,196,0.07) 0%, transparent 70%);
          top: -200px; right: -100px;
          animation: bgPulse 8s ease-in-out infinite;
        }
        .dash-bg::after {
          content: '';
          position: absolute;
          width: 400px; height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,153,255,0.05) 0%, transparent 70%);
          bottom: -100px; left: -100px;
          animation: bgPulse 10s ease-in-out infinite reverse;
        }
        @keyframes bgPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.7; }
        }

        /* ── LAYOUT ── */
        .dash-layout {
          position: relative;
          z-index: 1;
          max-width: 900px;
          margin: 0 auto;
          padding: 30px 20px 60px;
        }

        /* ── HEADER CARD ── */
        .dash-hero {
          background: linear-gradient(135deg, rgba(0,245,196,0.08) 0%, rgba(0,153,255,0.05) 100%);
          border: 1px solid rgba(0,245,196,0.15);
          border-radius: 24px;
          padding: 32px;
          display: flex;
          align-items: center;
          gap: 28px;
          margin-bottom: 24px;
          backdrop-filter: blur(20px);
          position: relative;
          overflow: hidden;
        }
        .dash-hero::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,245,196,0.5), transparent);
        }

        .dash-avatar-wrap {
          position: relative;
          flex-shrink: 0;
        }
        .dash-avatar {
          width: 88px; height: 88px;
          border-radius: 20px;
          object-fit: cover;
          border: 2px solid rgba(0,245,196,0.3);
        }
        .dash-avatar-ring {
          position: absolute;
          inset: -4px;
          border-radius: 24px;
          border: 2px solid transparent;
          background: linear-gradient(135deg, #00f5c4, #0099ff) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: destination-out;
          mask-composite: exclude;
          animation: ringRotate 4s linear infinite;
        }
        @keyframes ringRotate {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
        .dash-online-dot {
          position: absolute;
          bottom: -2px; right: -2px;
          width: 14px; height: 14px;
          background: #00f5c4;
          border-radius: 50%;
          border: 2px solid #060d1a;
          box-shadow: 0 0 8px rgba(0,245,196,0.6);
        }

        .dash-hero-info { flex: 1; }
        .dash-hero-name {
          font-family: 'Syne', sans-serif;
          font-size: 26px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.5px;
          margin-bottom: 4px;
        }
        .dash-hero-email {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
          margin-bottom: 14px;
        }
        .dash-hero-badges {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .dash-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.3px;
        }
        .badge-teal {
          background: rgba(0,245,196,0.12);
          border: 1px solid rgba(0,245,196,0.3);
          color: #00f5c4;
        }
        .badge-blue {
          background: rgba(0,153,255,0.1);
          border: 1px solid rgba(0,153,255,0.3);
          color: #4db8ff;
        }
        .badge-pink {
          background: rgba(255,77,136,0.1);
          border: 1px solid rgba(255,77,136,0.3);
          color: #ff6b9d;
        }

        .dash-hero-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }
        .btn-primary {
          padding: 10px 22px;
          background: linear-gradient(135deg, #00f5c4, #00c49a);
          color: #060d1a;
          border: none;
          border-radius: 12px;
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,245,196,0.3);
        }
        .btn-ghost {
          padding: 10px 22px;
          background: transparent;
          color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s;
          white-space: nowrap;
        }
        .btn-ghost:hover {
          border-color: rgba(255,255,255,0.25);
          color: #fff;
        }

        /* ── PHOTO GRID ── */
        .dash-photos {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          grid-template-rows: auto auto;
          gap: 8px;
          margin-bottom: 24px;
          border-radius: 20px;
          overflow: hidden;
        }
        .photo-item {
          overflow: hidden;
          position: relative;
        }
        .photo-item.main { grid-row: span 2; }
        .photo-item img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
          min-height: 120px;
        }
        .photo-item.main img { min-height: 250px; }
        .photo-item:hover img { transform: scale(1.04); }
        .photo-item::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(6,13,26,0.4) 0%, transparent 50%);
        }
        .photo-count-badge {
          position: absolute;
          bottom: 10px;
          right: 10px;
          background: rgba(0,245,196,0.9);
          color: #060d1a;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 20px;
          z-index: 2;
        }

        /* ── TABS ── */
        .dash-tabs {
          display: flex;
          gap: 4px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          padding: 4px;
          border-radius: 14px;
          margin-bottom: 20px;
        }
        .tab-btn {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 10px;
          background: transparent;
          color: rgba(255,255,255,0.4);
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.25s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }
        .tab-btn.active {
          background: rgba(0,245,196,0.1);
          color: #00f5c4;
          border: 1px solid rgba(0,245,196,0.2);
        }
        .tab-btn:hover:not(.active) { color: rgba(255,255,255,0.7); }

        /* ── SECTION CARD ── */
        .dash-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          margin-bottom: 16px;
          overflow: hidden;
          transition: border-color 0.3s;
        }
        .dash-card:hover { border-color: rgba(0,245,196,0.1); }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .card-title {
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }
        .card-edit-btn {
          width: 28px; height: 28px;
          border-radius: 8px;
          background: rgba(0,245,196,0.08);
          border: 1px solid rgba(0,245,196,0.15);
          color: #00f5c4;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 11px;
          transition: all 0.2s;
        }
        .card-edit-btn:hover {
          background: rgba(0,245,196,0.15);
          transform: scale(1.05);
        }

        .info-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          transition: background 0.2s;
        }
        .info-row:last-child { border-bottom: none; }
        .info-row:hover { background: rgba(255,255,255,0.02); }
        .info-label {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
          font-weight: 400;
        }
        .info-value {
          font-size: 13px;
          color: #e8eef6;
          font-weight: 500;
          text-align: right;
          max-width: 55%;
        }

        /* Toggle pill */
        .toggle-pill {
          width: 36px; height: 20px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          position: relative;
          transition: background 0.3s;
          flex-shrink: 0;
        }
        .toggle-pill.on { background: #00f5c4; }
        .toggle-pill.off { background: rgba(255,255,255,0.12); }
        .toggle-pill::after {
          content: '';
          position: absolute;
          width: 14px; height: 14px;
          border-radius: 50%;
          background: #fff;
          top: 3px;
          transition: left 0.3s;
          box-shadow: 0 1px 4px rgba(0,0,0,0.3);
        }
        .toggle-pill.on::after { left: 19px; }
        .toggle-pill.off::after { left: 3px; }

        /* ── ORIENTATION EDITOR ── */
        .ori-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 0 20px 16px;
        }
        .ori-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 20px;
          background: rgba(0,245,196,0.08);
          border: 1px solid rgba(0,245,196,0.2);
          color: #00f5c4;
          font-size: 12px;
          font-weight: 500;
        }
        .ori-tag-remove {
          background: none;
          border: none;
          color: rgba(0,245,196,0.5);
          cursor: pointer;
          font-size: 10px;
          padding: 0;
          line-height: 1;
          transition: color 0.2s;
        }
        .ori-tag-remove:hover { color: #ff6b9d; }

        .edit-panel {
          padding: 16px 20px;
          border-top: 1px solid rgba(255,255,255,0.05);
          background: rgba(0,245,196,0.02);
        }
        .edit-input-row {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;
        }
        .dash-input {
          flex: 1;
          padding: 10px 14px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: #e8eef6;
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s;
        }
        .dash-input::placeholder { color: rgba(255,255,255,0.25); }
        .dash-input:focus { border-color: rgba(0,245,196,0.4); }

        .btn-add {
          padding: 10px 16px;
          background: rgba(0,245,196,0.1);
          border: 1px solid rgba(0,245,196,0.25);
          color: #00f5c4;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s;
        }
        .btn-add:hover { background: rgba(0,245,196,0.2); }

        .edit-actions { display: flex; gap: 8px; }
        .btn-save {
          flex: 1;
          padding: 10px;
          background: linear-gradient(135deg, #00f5c4, #00c49a);
          color: #060d1a;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.25s;
        }
        .btn-save:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,245,196,0.25); }
        .btn-cancel {
          flex: 1;
          padding: 10px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.5);
          border-radius: 10px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-cancel:hover { color: #fff; border-color: rgba(255,255,255,0.2); }

        /* ── ABOUT SECTION ── */
        .about-text {
          padding: 18px 20px;
          font-size: 14px;
          line-height: 1.7;
          color: rgba(255,255,255,0.65);
        }

        /* ── STATS ROW ── */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }
        .stat-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 18px 16px;
          text-align: center;
          transition: all 0.3s;
        }
        .stat-card:hover {
          background: rgba(0,245,196,0.04);
          border-color: rgba(0,245,196,0.12);
          transform: translateY(-2px);
        }
        .stat-number {
          font-family: 'Syne', sans-serif;
          font-size: 26px;
          font-weight: 700;
          color: #00f5c4;
          line-height: 1;
          margin-bottom: 4px;
        }
        .stat-label {
          font-size: 11px;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* ── BOTTOM ACTIONS ── */
        .dash-bottom-actions {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }
        .btn-interests {
          flex: 1;
          padding: 14px;
          background: transparent;
          border: 1px solid rgba(0,245,196,0.2);
          color: #00f5c4;
          border-radius: 14px;
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .btn-interests:hover {
          background: rgba(0,245,196,0.06);
          border-color: rgba(0,245,196,0.4);
        }
        .btn-delete {
          padding: 14px 20px;
          background: transparent;
          border: 1px solid rgba(255,77,100,0.2);
          color: rgba(255,77,100,0.7);
          border-radius: 14px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .btn-delete:hover {
          background: rgba(255,77,100,0.06);
          border-color: rgba(255,77,100,0.4);
          color: #ff4d64;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 640px) {
          .dash-hero { flex-direction: column; text-align: center; padding: 24px 20px; }
          .dash-hero-badges { justify-content: center; }
          .dash-hero-actions { flex-direction: row; width: 100%; }
          .dash-photos { grid-template-columns: 1fr 1fr; }
          .photo-item.main { grid-row: span 1; grid-column: span 2; }
          .stats-row { grid-template-columns: repeat(3, 1fr); gap: 8px; }
          .dash-bottom-actions { flex-direction: column; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dash-layout > * {
          animation: fadeUp 0.5s ease both;
        }
        .dash-layout > *:nth-child(2) { animation-delay: 0.08s; }
        .dash-layout > *:nth-child(3) { animation-delay: 0.14s; }
        .dash-layout > *:nth-child(4) { animation-delay: 0.2s; }
        .dash-layout > *:nth-child(5) { animation-delay: 0.26s; }
      `}</style>

      <div className="dash-root">
        <div className="dash-bg" />
        <Navv />

        <div className="dash-layout">

          {/* ── HERO CARD ── */}
          <div className="dash-hero">
            <div className="dash-avatar-wrap">
              {/* <img
                className="dash-avatar"
                src="https://i.imgur.com/5b6pE5R.jpg"
                alt="profile"
              /> */}
              {/* <div className="dash-avatar-ring" />
              <div className="dash-online-dot" /> */}
            </div>

            <div className="dash-hero-info">
              {/* <div className="dash-hero-name">{user.name || user.email?.split('@')[0]}</div>
              <div className="dash-hero-email">{user.email}</div> */}
              <div className="dash-hero-badges">
                {/* <span className="dash-badge badge-teal">
                  <i className="fa fa-check-circle" style={{ marginRight: 4 }} />
                  Verified
                </span> */}
                {/* <span className="dash-badge badge-blue">
                  {settings?.gender || 'User'}
                </span>
                {settings?.showUserType?.type && (
                  <span className="dash-badge badge-pink">
                    {settings.showUserType.type}
                  </span>
                )} */}
              </div>
            </div>

            <div className="dash-hero-actions">
              {/* <button className="btn-primary">
                <i className="fa fa-pen" style={{ marginRight: 6, fontSize: 11 }} />
                Edit Profile
              </button>
              <button className="btn-ghost">
                <i className="fa fa-share-alt" style={{ marginRight: 6, fontSize: 11 }} />
                Share
              </button> */}
            </div>
          </div>

          {/* ── STATS ── */}
          {/* <div className="stats-row">
            {[
              { n: '2.4k', l: 'Likes' },
              { n: '128', l: 'Matches' },
              { n: '47', l: 'Views Today' },
            ].map(({ n, l }) => (
              <div className="stat-card" key={l}>
                <div className="stat-number">{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div> */}

          {/* ── PHOTO GRID ── */}
          <div className="dash-photos">
            <div className="photo-item main">
              <img src="https://i.imgur.com/5b6pE5R.jpg" alt="" />
            </div>
            <div className="photo-item">
              <img src="https://i.imgur.com/qIufhof.jpg" alt="" />
            </div>
            <div className="photo-item">
              <img src="https://i.imgur.com/8Km9tLL.jpg" alt="" />
            </div>
            <div className="photo-item">
              <img src="https://i.imgur.com/Jz5o4iZ.jpg" alt="" />
            </div>
            <div className="photo-item" style={{ position: 'relative' }}>
              <img src="https://i.imgur.com/2yAf6zS.jpg" alt="" />
              <span className="photo-count-badge">+5 More</span>
            </div>
          </div>

          {/* ── TABS ── */}
          <div className="dash-tabs">
            {[
              { id: 'profile', icon: 'fa-user', label: 'Profile' },
              { id: 'settings', icon: 'fa-sliders', label: 'Settings' },
              { id: 'details', icon: 'fa-list', label: 'Details' },
            ].map(t => (
              <button
                key={t.id}
                className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                <i className={`fa ${t.icon}`} style={{ fontSize: 12 }} />
                {t.label}
              </button>
            ))}
          </div>

          {/* ── PROFILE TAB ── */}
          {activeTab === 'profile' && (
            <>
              {/* Basic Info */}
              <div className="dash-card">
                <div className="card-header">
                  <span className="card-title">Basic Info</span>
                  <button className="card-edit-btn"><i className="fa fa-pen" /></button>
                </div>
                <div className="info-row">
                  <span className="info-label">Full Name</span>
                  <span className="info-value">{user.name || user.email}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Birthday</span>
                  <span className="info-value">{settings?.dob || '—'}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Gender</span>
                  <span className="info-value">{settings?.gender || '—'}</span>
                </div>
              </div>

              {/* About */}
              <div className="dash-card">
                <div className="card-header">
                  <span className="card-title">About You</span>
                  <button className="card-edit-btn"><i className="fa fa-pen" /></button>
                </div>
                <div className="about-text">
                  Hey! I love travel, music and meeting new people ❤️
                </div>
              </div>
            </>
          )}

          {/* ── SETTINGS TAB ── */}
          {activeTab === 'settings' && (
            <>
              <div className="dash-card">
                <div className="card-header">
                  <span className="card-title">Privacy & Visibility</span>
                </div>

                <div className="info-row">
                  <span className="info-label">Show my gender</span>
                  <button className={`toggle-pill ${settings?.showGender ? 'on' : 'off'}`} />
                </div>

                <div className="info-row">
                  <span className="info-label">Show my sexuality</span>
                  <button className={`toggle-pill ${settings?.showSexualOrientation ? 'on' : 'off'}`} />
                </div>

                {/* Interested In */}
                <div className="info-row">
                  <span className="info-label">Interested In</span>
                  {!showTypeEditing ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="info-value">{settings?.showUserType?.type || 'Not set'}</span>
                      <button
                        className="card-edit-btn"
                        onClick={() => { setShowTypeEditing(true); setShowTypeInput(settings?.showUserType?.type || ''); }}
                      >
                        <i className="fa fa-pen" />
                      </button>
                    </span>
                  ) : (
                    <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <input
                        className="dash-input"
                        style={{ width: 140 }}
                        value={showTypeInput}
                        onChange={e => setShowTypeInput(e.target.value)}
                        placeholder="Dating, Friends…"
                      />
                      <button className="btn-save" style={{ padding: '8px 12px', flex: 'none' }} onClick={handleSaveShowType}>Save</button>
                      <button className="btn-cancel" style={{ padding: '8px 12px', flex: 'none' }} onClick={() => setShowTypeEditing(false)}>✕</button>
                    </span>
                  )}
                </div>
              </div>

              {/* Orientation */}
              <div className="dash-card">
                <div className="card-header">
                  <span className="card-title">Sexual Orientation</span>
                  {!editingOrientations && (
                    <button className="card-edit-btn" onClick={() => setEditingOrientations(true)}>
                      <i className="fa fa-pen" />
                    </button>
                  )}
                </div>

                <div className="ori-tags">
                  {orientations.length > 0
                    ? orientations.map((ori, idx) => (
                        <span key={idx} className="ori-tag">
                          {ori.orientation || ori}
                          {editingOrientations && (
                            <button className="ori-tag-remove" onClick={() => handleRemoveOrientation(idx)}>✕</button>
                          )}
                        </span>
                      ))
                    : <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, padding: '4px 0' }}>Not set</span>
                  }
                </div>

                {editingOrientations && (
                  <div className="edit-panel">
                    <div className="edit-input-row">
                      <input
                        className="dash-input"
                        value={orientationInput}
                        onChange={e => setOrientationInput(e.target.value)}
                        placeholder="e.g., Heterosexual, Bisexual…"
                        onKeyPress={e => e.key === 'Enter' && handleAddOrientation(e)}
                      />
                      <button className="btn-add" onClick={handleAddOrientation}>
                        <i className="fa fa-plus" style={{ marginRight: 4 }} /> Add
                      </button>
                    </div>
                    <div className="edit-actions">
                      <button className="btn-save" onClick={handleSaveOrientations}>
                        <i className="fa fa-check" style={{ marginRight: 6 }} /> Save Changes
                      </button>
                      <button className="btn-cancel" onClick={() => { setEditingOrientations(false); setOrientationInput(''); }}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ── DETAILS TAB ── */}
          {activeTab === 'details' && (
            <div className="dash-card">
              <div className="card-header">
                <span className="card-title">Personal Details</span>
                <button className="card-edit-btn"><i className="fa fa-pen" /></button>
              </div>
              {[
                { label: 'Height', value: '170 cm', icon: 'fa-ruler-vertical' },
                { label: 'Weight', value: '60 kg', icon: 'fa-weight-scale' },
                { label: 'Relationship', value: 'Single', icon: 'fa-heart' },
                { label: 'Looking For', value: 'Friendship', icon: 'fa-magnifying-glass' },
                { label: 'Location', value: 'India', icon: 'fa-location-dot' },
              ].map(({ label, value, icon }) => (
                <div className="info-row" key={label}>
                  <span className="info-label">
                    <i className={`fa ${icon}`} style={{ marginRight: 8, color: 'rgba(0,245,196,0.5)', fontSize: 12 }} />
                    {label}
                  </span>
                  <span className="info-value">{value}</span>
                </div>
              ))}
            </div>
          )}

          {/* ── BOTTOM ACTIONS ── */}
          <div className="dash-bottom-actions">
            <button className="btn-interests">
              <i className="fa fa-sparkles" />
              Add More Interests
            </button>
            <button className="btn-delete">
              <i className="fa fa-trash" />
              Delete Profile
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Dashboard;
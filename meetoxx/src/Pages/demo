import React, { useState, useEffect } from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_ENDPOINTS } from "../config/api";

export default function SocialLogin() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Auto-login on page load
  useEffect(() => {
    checkExistingLogin();
  }, []);

  const checkExistingLogin = () => {
    // Check if user is already logged in
    const user = localStorage.getItem("user");
    const authToken = localStorage.getItem("authToken");

    if (user && authToken) {
      console.log("✅ User already logged in, redirecting to Home2");
      navigate("/Home2");
      return;
    }

    setLoading(false);
  };

  const handleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError(null);
      
      const token = credentialResponse?.credential;

      if (!token) {
        console.error("❌ No credential in response");
        setError("No token received from Google");
        setLoading(false);
        return;
      }

      console.log("📤 Sending token to backend:", API_ENDPOINTS.OAUTH_CALLBACK);

      const res = await axios.post(
        API_ENDPOINTS.OAUTH_CALLBACK,
        { token },
        { 
          headers: { "Content-Type": "application/json" },
          timeout: 15000 
        }
      );

      console.log("✅ Backend Response:", res.data);

      if (!res.data.success) {
        throw new Error(res.data.message || "Login failed");
      }

      // Save login info
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("authToken", res.data.token);

      console.log("✅ Login successful, redirecting...");
      alert("✅ Login Success!");
      
      // Redirect to home2
      setTimeout(() => navigate("/Home2"), 500);
      
    } catch (err) {
      console.error("❌ Error:", err.message);
      setError(`Login failed: ${err.message}`);
      setLoading(false);
    }
  };

  const handleError = (error) => {
    console.log("❌ Google Login Error:", error);
    setError("Google login failed - Check Google Cloud Console OAuth settings");
    setLoading(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Left Image */}
        <div className="auth-left">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="login"
          />
          <div className="overlay">
            <h2>Meetoxx</h2>
            <p>Find your perfect match</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="auth-right">
          <h2>Welcome Back</h2>
          <p className="sub">Login to continue</p>
          <br />

          {error && (
            <div style={{
              backgroundColor: "#ffe6e6",
              color: "#c33",
              padding: "12px",
              borderRadius: "6px",
              marginBottom: "15px",
              fontSize: "12px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word"
            }}>
              ⚠️ {error}
            </div>
          )}

          {loading && (
            <div style={{
              textAlign: "center",
              padding: "30px",
              color: "#666"
            }}>
              <div style={{
                fontSize: "40px",
                marginBottom: "10px"
              }}>⏳</div>
              <p>Checking login status...</p>
            </div>
          )}

          {!loading && (
            <>
              <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                theme="outline"
                size="large"
              />
            </>
          )}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: "Poppins", sans-serif; }

        .auth-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .auth-card {
          width: 100%;
          max-width: 900px;
          background: #fff;
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          animation: scaleIn 0.8s ease;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
        }

        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        /* Left */
        .auth-left {
          flex: 1;
          position: relative;
          animation: slideLeft 1s ease;
        }

        @keyframes slideLeft {
          from { transform: translateX(-40px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        .auth-left img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.45);
          color: #fff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px;
        }

        .overlay h2 { font-size: 32px; margin-bottom: 10px; }
        .overlay p { opacity: 0.9; }

        /* Right */
        .auth-right {
          flex: 1;
          padding: 50px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          animation: slideRight 1s ease;
        }

        @keyframes slideRight {
          from { transform: translateX(40px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        .auth-right h2 {
          font-size: 28px;
          margin-bottom: 8px;
        }

        .sub {
          color: #666;
          margin-bottom: 25px;
        }

        .demo-btn {
          margin-top: 15px;
          width: 100%;
          padding: 12px;
          background-color: #667eea;
          color: white;
          border: none;
          border-radius: 6px;
          fontSize: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .demo-btn:hover {
          background-color: #5568d3;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .auth-card { flex-direction: column; }
          .auth-left { height: 220px; }
          .overlay h2 { font-size: 24px; }
          .auth-right { padding: 30px 20px; }
        }
      `}</style>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_ENDPOINTS } from "../config/api";

export default function SocialLogin() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  ////////////////////////////////////////////////////////////
  // CHECK EXISTING LOGIN
  ////////////////////////////////////////////////////////////

  useEffect(() => {

    const token = localStorage.getItem("authToken");
    const user = localStorage.getItem("user");

    if (token && user) {

      const userObj = JSON.parse(user);

      if (userObj.isProfileComplete) {
        navigate("/Home2");
      } else {
        navigate("/onboarding");
      }

    } else {
      setLoading(false);
    }

  }, []);

  ////////////////////////////////////////////////////////////
  // GOOGLE SUCCESS
  ////////////////////////////////////////////////////////////

  const handleSuccess = async (credentialResponse) => {

    try {

      setLoading(true);
      setError(null);

      const googleToken = credentialResponse.credential;

      if (!googleToken) {
        throw new Error("No Google token received");
      }

      ////////////////////////////////////////////////////
      // STEP 1 → CALL OAUTH CALLBACK
      ////////////////////////////////////////////////////

      const res = await axios.post(
        API_ENDPOINTS.OAUTH_CALLBACK,
        { token: googleToken },
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      if (!res.data.success) {
        throw new Error(res.data.message);
      }

      const user = res.data.user;
      const authToken = res.data.token;

      ////////////////////////////////////////////////////
      // SAVE LOGIN INFO
      ////////////////////////////////////////////////////

      localStorage.setItem("authToken", authToken);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userId", user.id);

      ////////////////////////////////////////////////////
      // CHECK NEW USER OR OLD USER
      ////////////////////////////////////////////////////

      if (res.data.isNewUser) {

        console.log("🆕 New user → Signup flow");

        ////////////////////////////////////////////////////
        // CALL SIGNUP API
        ////////////////////////////////////////////////////

        const signupRes = await axios.post(
          API_ENDPOINTS.SIGNUP,
          {
            userId: user.id,
            email: user.email,
            name: user.name
          },
          {
            headers: {
              Authorization: `Bearer ${authToken}`
            }
          }
        );

        if (!signupRes.data.success) {
          throw new Error("Signup failed");
        }

        alert("Signup successful");

        ////////////////////////////////////////////////////
        // REDIRECT ONBOARDING
        ////////////////////////////////////////////////////

        navigate("/onboarding");

      } else {

        console.log("✅ Existing user → Login");

        alert("Login successful");

        navigate("/Home2");

      }

    } catch (err) {

      console.error(err);

      setError(err.message);

      setLoading(false);

    }

  };

  ////////////////////////////////////////////////////////////
  // GOOGLE ERROR
  ////////////////////////////////////////////////////////////

  const handleError = () => {

    setError("Google Login Failed");

    setLoading(false);

  };

  ////////////////////////////////////////////////////////////
  // UI
  ////////////////////////////////////////////////////////////

  return (

    <div className="auth-wrapper">

      <div className="auth-card">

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

        <div className="auth-right">

          <h2>Welcome</h2>

          <p>Login or Signup</p>

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          {loading ? (

            <p>Loading...</p>

          ) : (

            <GoogleLogin
              onSuccess={handleSuccess}
              onError={handleError}
              theme="outline"
              size="large"
            />

          )}

        </div>

      </div>

      <style>{`

      .auth-wrapper{
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        font-family:Poppins;
      }

      .auth-card{
        display:flex;
        width:900px;
        border-radius:15px;
        overflow:hidden;
        box-shadow:0 10px 40px rgba(0,0,0,0.2);
      }

      .auth-left{
        flex:1;
        position:relative;
      }

      .auth-left img{
        width:100%;
        height:100%;
        object-fit:cover;
      }

      .overlay{
        position:absolute;
        inset:0;
        background:rgba(0,0,0,0.4);
        color:white;
        display:flex;
        flex-direction:column;
        justify-content:center;
        padding:40px;
      }

      .auth-right{
        flex:1;
        padding:50px;
        display:flex;
        flex-direction:column;
        justify-content:center;
      }

      .error{
        background:#ffe6e6;
        padding:10px;
        margin-bottom:10px;
        color:red;
      }

      @media(max-width:768px){
        .auth-card{
          flex-direction:column;
          width:100%;
        }
      }

      `}</style>

    </div>

  );

}

import React, { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Rev from "./Pages/Rev";
import FAQ from "./Pages/FAQ";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup"
import Home2 from "./Pages/Home2"
import Dashboard from "./Pages/Dashboard";
import Match from "./Pages/Match";
import { setupAxiosInterceptors } from "./utils/axiosSetup";
import Discover from "./Pages/Discover";
import Near from "./Pages/Near";
import Message from "./Pages/Message";
import Search from "./Pages/Search";
import User from "./Pages/User";
const App = () => {
  const navigate = useNavigate();

  // Set up axios interceptors for authentication
  useEffect(() => {
    setupAxiosInterceptors(navigate);
  }, [navigate]);

  // Get Google Client ID from environment variable
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "273561677480-d8lhcihtqf409i72cj7jrj22rbprps08.apps.googleusercontent.com";

  // Log current origin for debugging OAuth errors
  console.log("📍 Current origin:", window.location.origin);
  console.log("🔑 Using Google Client ID:", GOOGLE_CLIENT_ID);

  return (
     <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/rev" element={<Rev />} />
      <Route path="/faq" element={<FAQ />} />

      <Route path="/login" element={<Login />} />

 <Route path="/Home" element={<Home />} />
       <Route path="/signup" element={<Signup />} />
        <Route path="/Home2" element={<Home2 />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Discover" element={<Discover />} />
            <Route path="/Near" element={<Near />} />
              <Route path="/Match" element={<Match />} />
                 <Route path="/Message" element={<Message />} />
                  <Route path="/Search" element={<Search />} />
                  <Route path="/User" element={<User />} />
    </Routes>
        </GoogleOAuthProvider>
  );
};

export default App;

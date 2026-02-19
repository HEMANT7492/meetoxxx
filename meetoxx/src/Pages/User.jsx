import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API_BASE_URL from "../config/api";
import Navv from "./Navv";
import Footer from "./Footer";

const USER_ID = JSON.parse(localStorage.getItem("user"))?.id;

const User = () => {
  const locationHook = useLocation();
  const userId = locationHook.state?.userId;

  const [user, setUser] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [matched, setMatched] = useState(false);

  useEffect(() => {
    if (userId) {
      fetchUser();
      fetchLocation();
    } else {
      setLoading(false);
    }
  }, [userId]);

  /* ================= FETCH USER ================= */
  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("authToken");

      const res = await fetch(
        `${API_BASE_URL}/api/user/v1/getUserById/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const data = await res.json();

      if (data?.status === 1) {
        setUser(data?.data);
      }
    } catch (e) {
      console.error("User Fetch Error:", e);
    }
  };

  /* ================= FETCH LOCATION ================= */
  const fetchLocation = async () => {
    try {
      const token = localStorage.getItem("authToken");

      const res = await fetch(
        `${API_BASE_URL}/api/user/location/updateLocationByUserId/${userId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({}),
        },
      );

      const data = await res.json();

      if (data?.status === 1) {
        setUserLocation(data?.data);
      }
    } catch (e) {
      console.error("Location Error:", e);
    } finally {
      setLoading(false);
    }
  };

  /* ================= MAKE MATCH ================= */

  /* ================= MAKE MATCH ================= */

const [sending,setSending] = useState(false);

const makeMatch = async (type = "like") => {

  if(sending) return;

  try{
    setSending(true);

    const token = localStorage.getItem("authToken");
    const currentUser = JSON.parse(localStorage.getItem("user"));

    const matcherId = currentUser.id;
    const likedUserId = userId;

    // ✅ send TYPE to backend
    const url =
      `${API_BASE_URL}/api/matches/v1/makeMatches` +
      `?userId=${likedUserId}` +
      `&matcherId=${matcherId}` +
      `&type=${type}`;

    const res = await fetch(url,{
      method:"POST",
      headers:{ Authorization:`Bearer ${token}` }
    });

    const data = await res.json();

    console.log("MakeMatch:",data);

    if(data.status === 1){

      setMatched(true);

      setTimeout(()=>{
        setMatched(false)
      },3000);

    }else{
      alert(data.message || "Match failed")
    }

  }catch(err){
    console.error(err)
    alert("Server error")
  }
  finally{
    setSending(false)
  }
};

  /* ================= LIKE ================= */
  const handleLike = async () => {
    await makeMatch("like");
  };

  /* ================= SUPER LIKE ================= */
  const handleSuperLike = async () => {
    await makeMatch("superlike");
  };

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="pulse-card" />
      </div>
    );
  }

  if (!user) {
    return <div style={{ padding: 120 }}>User Not Found</div>;
  }

  const image = user?.profileImage?.startsWith("http")
    ? user.profileImage
    : "5a0b2b040faf7bcee456ddef93e4bb19.jpg";

  const loc =
    userLocation?.city ||
    userLocation?.address ||
    userLocation?.state ||
    userLocation?.country ||
    user?.Locations?.[0]?.city ||
    user?.Locations?.[0]?.address ||
    "Unknown";

  return (
    <div className="profile-page">
      <Navv />

      {matched && <div className="matchBanner">🔥 IT'S A MATCH 🔥</div>}

      <div className="grid-bg" />
      <div className="glow g1" />
      <div className="glow g2" />

      <div className="hero">
        <img src={image} alt="" />
        <div className="heroShade" />
      </div>

      <div className="content">
        <div className="card neon center">
          <h1>{user?.name}</h1>
          <p className="loc">📍 {loc}</p>
        </div>

        <div className="card glass">
          <h3>About</h3>
          <p>{user?.bio || "No bio yet..."}</p>
        </div>

        <div className="card glass grid">
          <Info label="Height" value={user?.height} />
          <Info label="Weight" value={user?.weight} />
          <Info label="Gender" value={user?.gender} />
          <Info label="Status" value={user?.relationship} />
          <Info label="Joined" value={user?.createdAt?.slice(0, 10)} />
        </div>

        <div className="card glass">
          <h3>Interested In</h3>
          <p>{user?.interested || "-"}</p>
        </div>

        <div className="card glass">
          <h3>Looking For</h3>
          <p>{user?.lookingFor || "-"}</p>
        </div>

        <div className="card glass">
          <h3>Orientation</h3>
          <span className="pill">{user?.orientation || "-"}</span>
        </div>

        <div className="actionBar">
          <button className="likeBtn" onClick={handleLike}>
            ❤️ Like
          </button>
          <button className="superBtn" onClick={handleSuperLike}>
            ⭐ Super Like
          </button>
        </div>
      </div>

      <Footer />

      <style>{`
.matchBanner{
position:fixed;
top:80px;
left:50%;
transform:translateX(-50%);
background:#00ffc6;
color:#002;
padding:12px 40px;
border-radius:40px;
font-weight:bold;
box-shadow:0 0 20px #00ffc6;
z-index:9999;
animation:pop 0.4s ease;
}
@keyframes pop{
from{transform:translate(-50%,-20px);opacity:0}
to{transform:translate(-50%,0);opacity:1}
}

.profile-page{min-height:100vh;background:#051415;color:white;position:relative;overflow:hidden;}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);background-size:40px 40px;opacity:.25;}
.glow{position:absolute;width:420px;height:420px;filter:blur(140px);opacity:.5;animation:float 12s infinite alternate;}
.g1{background:#00ffc6;top:-100px;left:-100px;}
.g2{background:#0033ff;bottom:-100px;right:-100px;}
@keyframes float{to{transform:translate(60px,60px)}}
.hero{height:320px;overflow:hidden;position:relative;}
.hero img{width:100%;height:100%;object-fit:cover;}
.heroShade{position:absolute;inset:0;background:linear-gradient(to bottom,transparent,#051415);}
.content{max-width:900px;margin:auto;transform:translateY(-80px);}
.card{border-radius:15px;padding:22px;margin:14px;backdrop-filter:blur(18px);}
.glass{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);}
.neon{background:rgba(0,0,0,.45);}
.center{text-align:center}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;}
.infoBox{background:rgba(255,255,255,.04);padding:12px;border-radius:12px;text-align:center;}
.pill{background:#00ffc6;color:#003;padding:6px 16px;border-radius:30px;}
.actionBar{display:flex;justify-content:center;gap:20px;margin:25px;}
.likeBtn,.superBtn{padding:14px 26px;font-size:16px;border:none;border-radius:40px;cursor:pointer;}
.likeBtn{background:#ff2e63;color:white;}
.superBtn{background:#00ffc6;color:#002;}
.loader-wrap{height:100vh;display:flex;align-items:center;justify-content:center;background:#051415;}
.pulse-card{width:260px;height:160px;border-radius:18px;background:linear-gradient(90deg,#0f3334,#155,#0f3334);animation:pulse 1.3s infinite;}
@keyframes pulse{0%{opacity:.5}50%{opacity:1}100%{opacity:.5}}
`}</style>
    </div>
  );
};

const Info = ({ label, value }) => (
  <div className="infoBox">
    <small>{label}</small>
    <div>
      <b>{value || "-"}</b>
    </div>
  </div>
);

export default User;

import React, { useEffect, useRef, useState } from "react";
import { FaTimes, FaHeart, FaStar, FaUndo } from "react-icons/fa";
import API_BASE_URL from "../config/api";
import Navv from "./Navv";
import Footer from "./Footer";

const TinderSwipe = () => {
  const [users, setUsers] = useState([]);
  const [index, setIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [label, setLabel] = useState("");

  const cardRef = useRef(null);
  const startX = useRef(0);
  const currentX = useRef(0);

  /* FETCH USERS */
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("authToken");

      const res = await fetch(
        `${API_BASE_URL}/api/user/v1/getRandomUsersOnly/${user.id}?page=1`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const data = await res.json();
      if (data.status === 1) {
        setUsers(data.data);
        setIndex(0);
        setHistory([]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  /* SWIPE EVENTS */
  const onStart = e => {
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const onMove = e => {
    if (!startX.current) return;

    currentX.current = e.touches ? e.touches[0].clientX : e.clientX;
    const diff = currentX.current - startX.current;

    const rotate = diff / 15;
    const scale = 1 - Math.abs(diff) / 900;

    cardRef.current.style.transform =
      `translateX(${diff}px) rotate(${rotate}deg) scale(${scale})`;

    setLabel(diff > 80 ? "LIKE" : diff < -80 ? "NOPE" : "");
  };

  const onEnd = () => {
    const diff = currentX.current - startX.current;
    if (diff > 120) swipe("right");
    else if (diff < -120) swipe("left");
    else resetCard();

    setLabel("");
    startX.current = 0;
    currentX.current = 0;
  };

  const swipe = dir => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transition = "0.45s cubic-bezier(.2,.8,.2,1)";
    card.style.transform =
      dir === "right"
        ? "translateX(1300px) rotate(40deg)"
        : dir === "left"
        ? "translateX(-1300px) rotate(-40deg)"
        : "translateY(-1000px)";

    setTimeout(() => {
      card.style.transition = "";
      card.style.transform = "";
      setHistory(prev => [...prev, index]);
      setIndex(prev => prev + 1);
    }, 300);
  };

  const resetCard = () => {
    cardRef.current.style.transition = "0.35s";
    cardRef.current.style.transform = "translateX(0)";
  };

  const goBack = () => {
    if (!history.length) return;
    const last = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setIndex(last);
  };

  const user = users[index];

  /* LOADING */
  if (loading)
    return (
      <div className="loader">
        <div className="spin" />
        Loading Profiles...
      </div>
    );

  if (!user)
    return (
      <div className="loader">
        No profiles 😔
        <button onClick={fetchUsers}>Refresh</button>
      </div>
    );

  const image = user?.profileImage?.startsWith("http")
    ? user.profileImage
    : "5a0b2b040faf7bcee456ddef93e4bb19.jpg";

  const location = user?.Locations?.[0]?.city || "Unknown";

  return (
    <div className="page">

      <Navv />

      {/* HERO STYLE BACKGROUND */}
      <div className="grid-bg" />
      <div className="glow g1"/>
      <div className="glow g2"/>

      <div className="center">
        <div className="glass">

          <div
            className="card"
            ref={cardRef}
            onMouseDown={onStart}
            onMouseMove={onMove}
            onMouseUp={onEnd}
            onTouchStart={onStart}
            onTouchMove={onMove}
            onTouchEnd={onEnd}
            style={{ backgroundImage: `url(${image})` }}
          >
            <div className={`stamp ${label}`}>{label}</div>
            <div className="shade" />
            <div className="info">
              <h2>{user.name}</h2>
              <p>📍 {location}</p>
            </div>
          </div>

          <div className="actions">
            <button   className="btn back" onClick={goBack}><FaUndo/></button>
            <button className="btn nope" onClick={()=>swipe("left")}><FaTimes/></button>
            <button className="btn like" onClick={()=>swipe("right")}><FaHeart/></button>
            <button className="btn super" onClick={()=>swipe("up")}><FaStar/></button>
          </div>

        </div>
      </div>

      <Footer/>

{/* ================= STYLE ================= */}
<style>{`

.page{
min-height:100vh;
background:#051415;
color:white;
overflow:hidden;
position:relative;
}

/* GRID BACKGROUND */
.grid-bg{
position:absolute;
inset:0;
background-image:
linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
background-size:40px 40px;
opacity:.3;
}

/* GLOW BLOBS */
.glow{
position:absolute;
width:420px;
height:420px;
filter:blur(140px);
opacity:.5;
animation:float 12s infinite alternate;
}
.g1{background:#00ffc6;top:-100px;left:-100px;}
.g2{background:#0044ff;bottom:-100px;right:-100px;}

@keyframes float{
to{transform:translateY(60px) translateX(60px)}
}

/* CENTER */
.center{
display:flex;
justify-content:center;
padding-top:110px;
}

/* GLASS BOX */
.glass{
backdrop-filter:blur(20px);
background:rgba(255,255,255,.05);
border:1px solid rgba(255,255,255,.08);
padding:30px;
margin-bottom:50px;
border-radius:26px;
box-shadow:0 0 60px rgba(0,255,200,.15);
}

/* CARD */
.card{
width:340px;
height:420px;
margin-bottom:20px;
border-radius:20px;
background-size:cover;
background-position:center;
position:relative;
box-shadow:0 20px 60px rgba(0,0,0,.8);
}

/* SHADE */
.shade{
position:absolute;
inset:0;
border-radius:20px;
background:linear-gradient(to top, rgba(0,0,0,.9), transparent);
}

/* LABEL */
.stamp{
position:absolute;
top:20px;
left:20px;
font-size:34px;
font-weight:bold;
opacity:0;
}
.stamp.LIKE{color:#00ffc6;opacity:1}
.stamp.NOPE{color:#ff3355;opacity:1}

/* INFO */
.info{

position:absolute;
bottom:18px;
left:18px;
}

/* BUTTONS */
.actions{
margin-top:22px;
display:flex;


justify-content:center;
gap:18px;
}

.btn{
width:62px;
// margin-left:30px;
height:62px;
border-radius:50%;
border:none;
font-size:22px;
color:white;
cursor:pointer;
transition:.25s;
}
.btn:hover{
transform:scale(1.18);
}
.back{background:#555}
.nope{background:#ff3355}
.like{background:#00ffc6}
.super{background:#0077ff}

/* LOADER */
.loader{
height:80vh;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
}
.spin{
width:50px;
height:50px;
border:5px solid #333;
border-top:5px solid #00ffc6;
border-radius:50%;
animation:spin 1s linear infinite;
}
@keyframes spin{to{transform:rotate(360deg)}}

`}</style>

    </div>
  );
};

export default TinderSwipe;

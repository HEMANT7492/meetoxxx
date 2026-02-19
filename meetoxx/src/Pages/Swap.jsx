import React, { useEffect, useRef, useState } from "react";
import { FaTimes, FaHeart, FaStar, FaUndo } from "react-icons/fa";
import API_BASE_URL from "../config/api";

const TinderSwipe = () => {
  const [users, setUsers] = useState([]);
  const [index, setIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const cardRef = useRef(null);

  const loggedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("authToken");

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/user/v1/getRandomUsersOnly/${loggedUser.id}?page=1`,
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const data = await res.json();
      if (data.status === 1) setUsers(data.data);
    } catch (e) {
      console.log("Fetch error", e);
    }
    setLoading(false);
  };

  /* ================= API HIT ================= */
  /* ================= MATCH API HIT ================= */
  const hitInterestAPI = async (targetUserId, type) => {
    try {
      const body = {
        userId: loggedUser.id,
        matcherId: targetUserId,
        visit: true,
      };

      if (type === "like") body.like = true;
      if (type === "super") body.superLike = true;

      const res = await fetch(`${API_BASE_URL}/api/matches/v1/createMatch`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      console.log("MATCH RESPONSE:", data);
    } catch (e) {
      console.log("Match API error:", e);
    }
  };

  /* ================= LOCAL SAVE ================= */
  const saveLocal = (key, user) => {
    const prev = JSON.parse(localStorage.getItem(key)) || [];
    if (!prev.find((u) => u.id === user.id)) {
      prev.push(user);
      localStorage.setItem(key, JSON.stringify(prev));
    }
  };

  /* ================= SWIPE ================= */
  const swipe = (dir) => {
    const user = users[index];
    if (!user) return;

    // API HIT
    if (dir === "right") {
      saveLocal("likedUsers", user);
      hitInterestAPI(user.id, "like");
    }

    if (dir === "up") {
      saveLocal("superUsers", user);
      hitInterestAPI(user.id, "super");
    }

    const card = cardRef.current;
    card.style.transition = "0.35s";

    card.style.transform =
      dir === "right"
        ? "translateX(900px) rotate(25deg)"
        : dir === "left"
          ? "translateX(-900px)"
          : "translateY(-900px)";

    setTimeout(() => {
      card.style.transition = "";
      card.style.transform = "";
      setHistory((p) => [...p, index]);
      setIndex((p) => p + 1);
    }, 300);
  };

  /* ================= UNDO ================= */
  const goBack = () => {
    if (!history.length) return;
    const last = history[history.length - 1];
    setHistory((p) => p.slice(0, -1));
    setIndex(last);
  };

  const user = users[index];

  if (loading)
    return (
      <div className="loaderWrap">
        <div className="spin" />
      </div>
    );

  if (!user) return <p style={{ textAlign: "center" }}>No profiles</p>;

  const image = user.profileImage || "5a0b2b040faf7bcee456ddef93e4bb19.jpg";

  return (
    <div className="wrap">
      <div
        className="card"
        ref={cardRef}
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="info">
          <h2>{user.name}</h2>
        </div>
      </div>

      <div className="actions">
        <button className="b1" onClick={goBack}>
          <FaUndo />
        </button>
        <button className="b2" onClick={() => swipe("left")}>
          <FaTimes />
        </button>
        <button className="b3" onClick={() => swipe("right")}>
          <FaHeart />
        </button>
        <button className="b4" onClick={() => swipe("up")}>
          <FaStar />
        </button>
      </div>

      <style>{`
.wrap{max-width:380px;margin:auto;text-align:center}
.card{height:420px;border-radius:18px;background-size:100% 100%;box-shadow:0 20px 40px rgba(0,0,0,0.4)}
.info{color:white;padding:15px;background:linear-gradient(transparent,black);height:100%;display:flex;flex-direction:column;justify-content:flex-end}
.actions{display:flex;gap:15px;justify-content:center;margin-top:15px}
.actions button{width:55px;height:55px;border-radius:50%;border:none;color:white;font-size:20px;padding-left:18px}
.b1{background:#777}
.b2{background:#ff4458}
.b3{background:#00e676}
.b4{background:#00b0ff}
.loaderWrap{display:flex;justify-content:center;align-items:center;height:300px}
.spin{width:40px;height:40px;border:4px solid #eee;border-top:4px solid #ff4d88;border-radius:50%;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
`}</style>
    </div>
  );
};

export default TinderSwipe;

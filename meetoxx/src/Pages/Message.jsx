import React, { useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import Navv from "./Navv";

const BASE = "http://localhost:3001";

export default function Message() {

  const [keyword, setKeyword] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const searchUsers = async () => {
    if (!keyword) return;

    setLoading(true);
    setMsg("");
    setUsers([]);

    try {
      const res = await axios.get(
        `${BASE}/api/user/v1/findUsersByKeyword?id=${user.id}&keyword=${keyword}&page=1`
      );

      const data = res.data.data || [];
      setUsers(data);

      if (!data.length) setMsg("People not found");

    } catch {
      setMsg("People not found");
    }

    setLoading(false);
  };

  return (
    <div className="page">

      <Navv/>

      <div className="hero">

        <h1>Messages</h1>
        <p>Find people and start conversations instantly</p>

        {/* SEARCH */}
        <div className="search">
          <input
            placeholder="Search people..."
            value={keyword}
            onChange={(e)=>setKeyword(e.target.value)}
            onKeyDown={(e)=> e.key==="Enter" && searchUsers()}
          />
          <button onClick={searchUsers}>
            <FaSearch/>
          </button>
        </div>

      </div>

      {/* RESULT LIST */}
      <div className="results">

        {loading &&
          [1,2,3].map(i=><div key={i} className="skeleton"/>)
        }

        {!loading && msg && (
          <p className="msg">{msg}</p>
        )}

        {!loading && users.map(u=>(
          <div className="card" key={u.id}>

            <img
              src={u.Images?.[0]?.Image || "/avatar.png"}
              alt=""
            />

            <div className="info">
              <b>{u.name}</b>
              <span>{u.Interests?.[0]?.name || "No interests"}</span>
            </div>

            <button className="chatBtn">
              Chat
            </button>

          </div>
        ))}

      </div>

<style>{`

/* PAGE BG (Screenshot Style) */
.page{
min-height:100vh;
color:white;
font-family:Poppins, sans-serif;

background:
radial-gradient(circle at 20% 20%, #0a3b36 0%, transparent 40%),
radial-gradient(circle at 80% 20%, #062d3a 0%, transparent 40%),
#020617;

padding-top:90px;
}

/* HERO */
.hero{
text-align:center;
padding:40px 20px 30px;
}

.hero h1{
font-size:52px;
font-weight:700;
margin-bottom:10px;
}

.hero p{
opacity:.7;
margin-bottom:25px;
}

/* SEARCH */
.search{
display:flex;
max-width:520px;
margin:auto;
background:rgba(255,255,255,.06);
border-radius:40px;
overflow:hidden;
border:1px solid rgba(255,255,255,.1);
backdrop-filter:blur(20px);
}

.search input{
flex:1;
padding:16px;
background:transparent;
border:none;
color:white;
outline:none;
}

.search button{
background:#00e6b8;
border:none;
padding:0 22px;
cursor:pointer;
color:#003;
font-size:18px;
transition:.3s;
}

.search button:hover{
box-shadow:0 0 18px #00e6b8;
}

/* RESULTS */
.results{
max-width:900px;
margin:40px auto;
display:grid;
gap:16px;
}

/* USER CARD */
.card{
display:flex;
align-items:center;
gap:14px;
padding:16px 20px;
border-radius:18px;

background:rgba(255,255,255,.04);
border:1px solid rgba(255,255,255,.08);
backdrop-filter:blur(16px);

transition:.3s;
}

.card:hover{
transform:translateY(-6px);
box-shadow:0 0 30px rgba(0,255,200,.15);
}

.card img{
width:55px;
height:55px;
border-radius:50%;
object-fit:cover;
}

.info{
flex:1;
display:flex;
flex-direction:column;
}

.info span{
opacity:.6;
font-size:14px;
}

/* BUTTON */
.chatBtn{
background:transparent;
border:1px solid rgba(255,255,255,.4);
color:white;
padding:8px 18px;
border-radius:24px;
cursor:pointer;
transition:.3s;
}

.chatBtn:hover{
background:#00e6b8;
color:#002;
border:none;
}

/* SKELETON */
.skeleton{
height:70px;
border-radius:14px;
background:linear-gradient(90deg,#111,#222,#111);
background-size:200%;
animation:shine 1.2s infinite;
}

@keyframes shine{
to{background-position:200%}
}

.msg{
text-align:center;
opacity:.6;
}

`}</style>

    </div>
  );
}

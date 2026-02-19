import React, { useState } from "react";
import axios from "axios";
import { FaHeart, FaEye, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import Navv from "./Navv";

const USER_ID = JSON.parse(localStorage.getItem("user"))?.id;
const BASE = "http://localhost:3001";

export default function Favorite(){

const [active,setActive]=useState("match");
const [list,setList]=useState([]);
const [loading,setLoading]=useState(false);
const [msg,setMsg]=useState("");

/* ⭐ PAGINATION STATES ⭐ */
const [page,setPage]=useState(1);
const [hasMore,setHasMore]=useState(true);

/* ================= LOAD TAB ================= */

const loadTab = async (type, reset=true) => {

  if(loading) return;

  const nextPage = reset ? 1 : page;

  if(reset){
    setActive(type);
    setList([]);
    setMsg("");
    setHasMore(true);
  }

  setLoading(true);

  try {
    const token = localStorage.getItem("authToken");

    let url="";

    if(type==="match")
      url=`${BASE}/api/user/v1/getAllMatched/${USER_ID}?page=${nextPage}`;

    if(type==="visit")
      url=`${BASE}/api/user/v1/getAllVisited/${USER_ID}?page=${nextPage}`;

    if(type==="like")
      url=`${BASE}/api/user/v1/getAllLiked/${USER_ID}?page=${nextPage}`;

    if(type==="super")
      url=`${BASE}/api/user/v1/getAllSuperLiked/${USER_ID}?page=${nextPage}`;

    const res = await axios.get(url,{
      headers:{ Authorization:`Bearer ${token}` }
    });

    const data = res.data?.data || [];

    if(reset){
      setList(data);
      setPage(2);
    }else{
      setList(prev => [...prev, ...data]);
      setPage(prev => prev + 1);
    }

    if(data.length === 0){
      setHasMore(false);
      if(reset) setMsg("People not found");
    }

  } catch(e) {
    console.log(e);
    setMsg("Server error");
  }

  setLoading(false);
};

/* ================= UI ================= */

return(
<div className="page">

<Navv/>

<div className="grid-bg"/>
<div className="glow g1"/>
<div className="glow g2"/>

<div className="modal">

{/* ================= TABS ================= */}

<div className="tabs">

<button onClick={()=>loadTab("match")} className={active==="match"?"a":""}>
<FaHeart/> Match
</button>

<button onClick={()=>loadTab("visit")} className={active==="visit"?"a":""}>
<FaEye/> Visit
</button>

<button onClick={()=>loadTab("like")} className={active==="like"?"a":""}>
<FaHeart/> Like
</button>

<button onClick={()=>loadTab("super")} className={active==="super"?"a":""}>
<FaStar/> Super
</button>

<div className="underline" style={{
left:
active==="match"?"0%":
active==="visit"?"25%":
active==="like"?"50%":"75%"
}}/>

</div>

{/* ================= LIST ================= */}

<div className="box">

{loading && page===1 && [1,2,3].map(i=>(<div key={i} className="skeleton"/>))}

{!loading && msg && <p className="msg">{msg}</p>}

{list.map(u=>{

const image =
u?.profileImage?.startsWith("http")
? u.profileImage
: "/avatar.png";

return(
<Link
to="/User"
state={{userId:u.id}}
className="row"
key={u.id}
>
<img src={image} alt=""/>
<div className="info">
<b>{u.name}</b>

</div>
</Link>
)})}
{/* 
⭐ LOAD MORE BUTTON ⭐
{hasMore && list.length>0 && (
<button


>

</button>
)} */}

</div>
</div>


<style>{`

.page{
min-height:100vh;
background:#051415;
padding-top:100px;
overflow:hidden;
position:relative;
color:white;
}

.grid-bg{
position:absolute;
inset:0;
background-image:
linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
background-size:40px 40px;
opacity:.25;
}

.glow{
position:absolute;
width:420px;
height:420px;
filter:blur(140px);
opacity:.5;
animation:float 12s infinite alternate;
}
.g1{background:#00ffc6;top:-120px;left:-120px}
.g2{background:#0033ff;bottom:-120px;right:-120px}

@keyframes float{
to{transform:translate(60px,60px)}
}

.modal{
max-width:680px;
margin:auto;
padding:25px;
border-radius:26px;
background:rgba(255,255,255,.05);
border:1px solid rgba(255,255,255,.08);
backdrop-filter:blur(28px);
box-shadow:0 0 40px rgba(0,255,200,.2);
}

.tabs{
display:flex;
position:relative;
margin-bottom:18px;
}
.tabs button{
flex:1;
padding:12px;
border:none;
background:transparent;
color:white;
font-weight:600;
display:flex;
gap:8px;
justify-content:center;
align-items:center;
cursor:pointer;
}
.tabs button.a{color:#00ffc6}

.underline{
position:absolute;
bottom:0;
height:3px;
width:25%;
background:#00ffc6;
transition:.35s;
}

.box{
background:rgba(255,255,255,.04);
border-radius:18px;
padding:12px;
min-height:240px;
}

.row{
display:flex;
gap:12px;
align-items:center;
padding:12px;
border-radius:14px;
transition:.25s;
text-decoration:none;
color:white;
}
.row:hover{
background:rgba(255,255,255,.06);
transform:translateY(-3px);
box-shadow:0 0 20px rgba(0,255,200,.25);
}

.row img{
width:50px;
height:50px;
border-radius:50%;
object-fit:cover;
border:2px solid #00ffc6;
}

.skeleton{
height:60px;
border-radius:12px;
margin:10px 0;
background:linear-gradient(90deg,#0e3334,#155,#0e3334);
background-size:200%;
animation:shine 1.2s infinite;
}

@keyframes shine{
to{background-position:200%}
}

.msg{
text-align:center;
color:#bbb;
padding:30px;
}

`}</style>


<style>{`

/* ADDITIONAL STYLE */

.loadMore{
width:100%;
padding:12px;
border-radius:12px;
border:none;
background:#00ffc6;
color:#003;
font-weight:bold;
cursor:pointer;
margin-top:10px;
transition:.25s;
}

.loadMore:hover{
transform:scale(1.03);
box-shadow:0 0 20px #00ffc6;
}

/* KEEP ALL YOUR OLD CSS SAME BELOW */

.page{
min-height:100vh;
background:#051415;
padding-top:100px;
overflow:hidden;
position:relative;
color:white;
}

/* (baaki pura CSS untouched) */

`}</style>

</div>
);
}


import React, { useEffect, useState } from "react";
import API_BASE_URL from "../config/api";
import Navv from "./Navv";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const NearbyUsers = () => {

  const [users,setUsers]=useState([]);
  const [page,setPage]=useState(1);
  const [loading,setLoading]=useState(false);
  const [showFilter,setShowFilter]=useState(false);

  const [gender,setGender]=useState("");
  const [location,setLocation]=useState("");
  const [distance,setDistance]=useState(100);
  const [ageMin,setAgeMin]=useState(18);
  const [ageMax,setAgeMax]=useState(90);

  useEffect(()=>{fetchUsers(1,false)},[]);

  const fetchUsers=async(pg=1,apply=false)=>{
    setLoading(true);
    try{
      const user=JSON.parse(localStorage.getItem("user"));
      const token=localStorage.getItem("authToken");

      let url=`${API_BASE_URL}/api/user/v1/getRandomUsersOnly/${user.id}?page=${pg}&limit=6`;

      if(apply){
        url+=`&gender=${gender}&location=${location}&distance=${distance}&ageMin=${ageMin}&ageMax=${ageMax}`;
      }

      const res=await fetch(url,{
        headers:{Authorization:`Bearer ${token}`}
      });

      const data=await res.json();

      if(data.status===1){
        if(pg===1) setUsers(data.data);
        else setUsers(prev=>[...prev,...data.data]);
      }

    }catch(e){console.error(e)}
    finally{setLoading(false)}
  };

  const loadMore=()=>{
    const next=page+1;
    setPage(next);
    fetchUsers(next,true);
  };

  const applyFilter=()=>{
    setShowFilter(false);
    setPage(1);
    fetchUsers(1,true);
  };

  return(
<div className="nearby-page">

<Navv/>

<div className="grid-bg"/>
<div className="glow g1"/>
<div className="glow g2"/>

<button className="filter-btn" onClick={()=>setShowFilter(true)}>
⚙ Filter
</button>

<div className="nearby-grid">
{users.map(user=>{
const image=user?.profileImage?.startsWith("http")
?user.profileImage
:"5a0b2b040faf7bcee456ddef93e4bb19.jpg";

return(
<Link to="/User" state={{userId:user.id}} key={user.id} className="card">

<img src={image} alt=""/>

<div className="overlay">
<div className="nameBox">
{user.name}
</div>
</div>

</Link>
)
})}
</div>

<div className="load-wrap">
<button onClick={loadMore}>
{loading?"Loading...":"Load More"}
</button>
</div>

<Footer/>

{showFilter && (
<div className="filter-back" onClick={()=>setShowFilter(false)}>
<div className="filter-panel" onClick={e=>e.stopPropagation()}>
<h3>Filter Users</h3>

<div className="gender">
{["Male","Female","Transgender"].map(g=>(
<button
key={g}
className={gender===g?"active":""}
onClick={()=>setGender(g)}
>{g}</button>
))}
</div>

<input
placeholder="Location"
value={location}
onChange={e=>setLocation(e.target.value)}
/>

<label>Distance {distance} KM</label>
<input type="range" min="1" max="500"
value={distance}
onChange={e=>setDistance(e.target.value)}
/>

<label>Age {ageMin}-{ageMax}</label>
<input type="range" min="18" max="90"
value={ageMin}
onChange={e=>setAgeMin(e.target.value)}
/>
<input type="range" min="18" max="90"
value={ageMax}
onChange={e=>setAgeMax(e.target.value)}
/>

<div className="actions">
<button onClick={()=>setShowFilter(false)}>Close</button>
<button className="apply" onClick={applyFilter}>Apply</button>
</div>
</div>
</div>
)}

<style>{`

.nearby-page{
min-height:100vh;
padding-top:90px;
background:#051415;
color:white;
overflow:hidden;
position:relative;
}

.grid-bg{
position:absolute;
inset:0;
background-image:
linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
background-size:40px 40px;
opacity:.3;
}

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

.nearby-grid{
display:grid;
gap:24px;
padding:30px;
grid-template-columns:repeat(auto-fit,minmax(230px,1fr));
max-width:1200px;
margin:auto;
}

.card{
position:relative;
height:310px;
border-radius:20px;
overflow:hidden;
background:rgba(255,255,255,.05);
border:1px solid rgba(255,255,255,.1);
transition:.3s;
box-shadow:0 0 40px rgba(0,255,200,.15);
}
.card:hover{
transform:translateY(-10px) scale(1.03);
box-shadow:0 0 30px #00ffc6;
}

.card img{
width:100%;
height:100%;
object-fit:cover;
}

.overlay{
position:absolute;
bottom:0;

width:100%;
padding:15px;
background:linear-gradient(to top,#000,transparent);
}

/* ⭐ NAME BORDER BOX */
.nameBox{
display:inline-block;
padding:8px 16px;

border-radius:14px;
border:1px solid rgba(255,255,255,.6);
background:rgba(0,0,0,.35);
backdrop-filter:blur(10px);
font-weight:600;
letter-spacing:.5px;
box-shadow:0 0 10px rgba(0,255,200,.4);
}

/* BUTTONS */
.filter-btn{
position:fixed;
top:100px;
right:25px;

z-index:50;
background:#00ffc6;
border:none;
padding:12px 22px;
border-radius:30px;
color:#003;
font-weight:bold;
box-shadow:0 0 14px #00ffc6;
}

.load-wrap{text-align:center;margin:25px;}
.load-wrap button{
background:#00ffc6;
border:none;
padding:12px 40px;
border-radius:30px;
color:#003;
font-weight:bold;
}

.filter-back{
position:fixed;
inset:0;
background:rgba(0,0,0,.6);
z-index:200;
}
.filter-panel{
position:absolute;
bottom:0;
width:100%;
background:#071c1d;
border-radius:20px 20px 0 0;
padding:20px;
animation:slide .3s ease;
}

@keyframes slide{
from{transform:translateY(100%)}
to{transform:translateY(0)}
}

.gender{display:flex;gap:10px;margin:10px 0;}
.gender button{
flex:1;
padding:10px;
border:none;
border-radius:20px;
background:#0e3334;
color:white;
}
.gender .active{
background:#00ffc6;
color:#003;
}

.actions{display:flex;gap:10px;}
.actions button{
flex:1;
padding:12px;
border:none;
border-radius:25px;
}
.apply{
background:#00ffc6;
color:#003;
}

`}</style>

</div>
  );
};

export default NearbyUsers;

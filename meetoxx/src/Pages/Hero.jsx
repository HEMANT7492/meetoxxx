
import React, { useEffect, useRef } from "react";
import { FaArrowRotateLeft } from "react-icons/fa6";
import { FaExpandArrowsAlt } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import  { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { FaPeopleArrows } from "react-icons/fa";
import { Link } from "react-router-dom";

const testimonials = [
  {
    id: 1,
    name: "Wiljum Rivees",
  
    text:
      "Drama enable worldwide action team where Procedu Aran Manu Produc Raher Convene Motin Was Procedur Arramin",
    avatar: "slider-img.png",
    position: "usa"
  },
  {
    id: 2,
    name: "Sarah John",

    text:
      "Amazing platform with smooth experience and perfect matching system.",
    avatar: "slider-img2.png",
    position: "europe"
  },
  {
    id: 3,
    name: "Anita Roy",
   
    text:
      "Best dating experience with secure and fast communication.",
    avatar: "slider-img1.png",
    position: "india"
  }
];


const Hero = () => {
  const [active, setActive] = useState(testimonials[0]);
      const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current.classList.add("show");
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(sectionRef.current);
  }, []);

 const [name, setName] = useState("");
  const [crush, setCrush] = useState("");
  const [percent, setPercent] = useState(0);
  const [, setAnimate] = useState(false);

  const calculateLove = () => {
    if (!name || !crush) return alert("Please enter both names ❤️");

    const value =
      (name.length * crush.length * 7) % 101; // fun logic

    setAnimate(false);
    setPercent(0);

    setTimeout(() => {
      setAnimate(true);
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setPercent(i);
        if (i >= value) clearInterval(interval);
      }, 20);
    }, 200);
  };

const sectionReff = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionReff.current.classList.add("active");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionReff.current);
  }, []);


const sectionRefff = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRefff.current.classList.add("show");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRefff.current);
  }, []);


  return (
    <div>
<div>
  <section id="hsHero">
    {/* floating particles */}
    <div className="hsParticle" style={{left: '10%', animationDelay: '0s'}} />
    <div className="hsParticle" style={{left: '40%', animationDelay: '3s'}} />
    <div className="hsParticle" style={{left: '70%', animationDelay: '6s'}} />
    {/* TITLE */}
    <div id="hsTitle">
      <h1>Find Your <span>Perfect Match</span></h1>
    </div>
    {/* CENTER */}
    <div id="hsCenter">
      {/* LEFT CARD */}
      <div className="hsCard" id="hsCardLeft">
        <img style={{width: '100%', height: '100%'}} src="ChatGPT Image Jan 30, 2026, 04_34_32 PM.png" alt />
      </div>
      {/* RING */}
      <div id="hsRing" />
      {/* MODEL */}
      <div id="hsModel">
        <img src="pexels-umutdagli-13718747.jpg" />
         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',  color: '#FFC0CB', textDecoration: 'none', fontSize: 30, marginBottom: 15, /* boxShadow: '0 8px 20px rgba(0,0,0,0.15)', */
  transition: '.25s ease', position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)', gap: 25, zIndex: 5}}>
    
           <Link to="/Login">  <FaArrowRotateLeft /></Link>
                    <Link to="/Login">        <FaExpandArrowsAlt /></Link>


       <Link to="/Login">               <FaHeart /></Link>
  
         
            <Link to="/Login" className="icon-btn star">
      <FaStar />
            </Link>
                   
          </div>
       
{/* <div className="h11">
<a href="">        
    <h1 >Rani kumari</h1>
    <p>patna Bihar</p></a>
</div>
                    */}
      
            </div>
      {/* </div> */}
      {/* RIGHT CARD */}
      <div className="hsCard" id="hsCardRight">
        <img style={{width: '100%', height: '100%', marginRight: 30}} src="5b760d89-a4d3-410c-baa7-134bac209189-md.jpeg" />
        <span /><span /><span />
      </div>
    </div>
    {/* SEARCH */}
    <div id="hsSearch">
      <select className="hsSelect"><option>Women</option><option>Men</option></select>
      <select className="hsSelect"><option>Man</option><option>Women</option></select>
      <select className="hsSelect"><option>18-25</option><option>26-35</option><option>36-45</option></select>
      <select className="hsSelect"><option>Indian</option><option>Other</option></select>
      <button className="hsFindBtn">Find Your Partner</button>
    </div>

  </section>

  {/* main header wrapper end*/}
  {/* index four about wrapper start */}
  <section className="dating-about" ref={sectionRef}>
      <div className="about-wrapper">

        {/* IMAGE */}
        <div className="about-image animate-left">
<img src="ind4-about-img.png" alt="" />
        </div>

        {/* CONTENT */}
       <div className="flex">
         <div className="about-content animate-right">
          <h2>
            Dating Better <span>Than Ever Before</span>
          </h2>

          <p>
            This theme extends default WordPress profiles. User can edit profile
            fields, upload photos, add favorites, view gifts and read messages.
          </p>

          <p>
            User can edit privacy settings without even seeing the WordPress
            back-end. Clean, fast & secure.
          </p>

          <div className="author">
            <strong>Samuel John</strong>
            <span>Samuel John</span>
          </div>
            <div className="features">
        <div className="feature-box animate-up">
          <span className="icon"><FaLock /></span>
          <h4>100% Privacy</h4>
        </div>

        <div className="feature-box animate-up delay-1">
          <span className="icon"><FaCheck /></span>
          <h4>Verified Profile</h4>
        </div>

        <div className="feature-box animate-up delay-2">
          <span className="icon">     <FaStar /></span>
          <h4>Real Matches</h4>
        </div>
      </div>
        </div>
       </div>
        
      </div>
    

      {/* FEATURES */}
      
    </section>
 
  {/* index four wrapper end */}
  {/* index four love calculator start */}
 <section className="love-wrapper">

    <h1 className="font-poppins font-normal">Welcome to This Great Invention of <span className="mm">Doctor Love!</span></h1>
      {/* FLOATING HEARTS */}
      <span className="heart h1">❤️</span>
      <span className="heart h2">❤️</span>
      <span className="heart h3">❤️</span>
          <span className="heart h3">❤️</span>
    

      {/* CIRCLE */}
      <div className="circle-box">
        <svg>
          <circle cx="150" cy="150" r="140" />
          <circle
            cx="150"
            cy="150"
            r="140"
            style={{
              strokeDashoffset: 880 - (880 * percent) / 100,
            }}
          />
        </svg>
        <h2>{percent}%</h2>
      </div>

      {/* FORM */}
      <div className="love-form">
        <div className="field">
          <label>Your Name</label>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Your Crush</label>
          <input
            type="text"
            placeholder="Crush Name"
            value={crush}
            onChange={(e) => setCrush(e.target.value)}
          />
        </div>

        <button onClick={calculateLove}>Calculate Love</button>
      </div>
    </section>
  {/* index four Love Calculator end */}
  {/* index four step wrapper start */}
  <section className="how-section" ref={sectionReff}>
      {/* LEFT IMAGE */}
      <div className="how-left">
        <img src="pexels-leeloothefirst-4629925.jpg" alt="couple" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="how-right">
        <span className="small-title">
          How It Work <span className="line">❤</span>
        </span>

        <h2>
          You're Just <span>3 Steps Away</span>
        </h2>

        <div className="steps">
          {/* STEP 1 */}
          <div className="step">
            <div className="icon">
         <FaPlus />
            </div>
            <div className="text">
              <h3>Create Account</h3>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration.
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="step">
            <div className="icon">
           <FaHeart />
            </div>
            <div className="text">
              <h3>Enjoy Date</h3>
              <p>
                The standard chunk of Lorem Ipsum used since the 1500s is
                reproduced for those interested.
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="step">
            <div className="icon">
         <FaPeopleArrows />
            </div>
            <div className="text">
              <h3>Comparison Your Partner</h3>
              <p>
                It over 2000 years old. Richard McClintock, a Latin professor
                looked up obscure Latin words.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  {/* index four step wrapper end */}
  {/* index four meet single wrapper start */}
  <section className="about-gallery">

      {/* Heading */}
      <div className="about-heading">
        <span className="mini-title">
          ❤ About Us ❤
        </span>
        <h2>
          Dating Better <span>Than Ever Before</span>
        </h2>
      </div>

      {/* Decorative Shapes */}
      <span className="circle-decor left"></span>
      <span className="circle-decor right"></span>

      {/* Gallery */}
      <div className="gallery-grid">
        <div className="gallery-item big">
          <img src="meet-single-img-1.png" alt="London" />
        </div>

        <div className="gallery-item wide">
          <img src="meet-single-img-2.png" alt="Dubai" />
        </div>

        <div className="gallery-item">
          <img src="meet-single-img-3.png" alt="Mountains" />
        </div>

        <div className="gallery-item">
          <img src="meet-single-img-5.png" alt="Taj Mahal" />
        </div>

        <div className="gallery-item">
          <img src="meet-single-img-2.png" alt="Paris" />
        </div>
      </div>
    </section>
  {/* index four meet single wrapper start */}
  {/* index four success wrapper start*/}
  {/* index four success wrapper end*/}
  {/* index four map-detail wrapper start*/}
 
</div>

 <section className="testimonial-section">
      {/* Heading */}
      <div className="testimonial-heading">
        <span className="small-title">❤️ Testimonial ❤️</span>
        <h2>
          What Our <span>Client Say</span>
        </h2>
      </div>

      {/* Map Area */}
      <div className="map-wrapper">
        <img
          src="360_F_164557501_TRqOzjUGTC6KysFg8w25U8EUE4vcsiHC.jpg"
          alt="World Map"
          className="world-map"
        />

        {/* Avatars */}
        {testimonials.map((item) => (
          <div
            key={item.id}
            className={`avatar-pin ${item.position}`}
            onMouseEnter={() => setActive(item)}
            onClick={() => setActive(item)}
          >
            <span className="pulse"></span>
            <img src={item.avatar} alt={item.name} />
          </div>
        ))}

        {/* Testimonial Card */}
        <div className="testimonial-card">
          <p>{active.text}</p>

          <h4>{active.name}</h4>
          <span>{active.role}</span>
        </div>
      </div>
    </section>
  <section className="download-section" ref={sectionRefff}>
      <div className="download-container">
        
        {/* PHONE IMAGE */}
        <div className="phone-box">
          <img   src="imgi_11_choose-removebg-preview.png" alt="App Preview" />
        </div>

        {/* CONTENT */}
        <div className="download-content">
          <span className="download-tag">
            Download <span className="line"></span> ❤️
          </span>

          <h2>The Ready For Long life App</h2>

          <p>
            Drama enable worldwide action team where Procedu Aran Manu
            Produc Raher Convene Motin Was Procedur Arramin
          </p>

          <div className="store-buttons">
            {/* <img src="5a902dbf7f96951c82922875.png" alt="Google Play" /> */}
                 {/* <img src="5a902dbf7f96951c82922875.png" alt="Google Play" /> */}
                      {/* <img style={{ height: "80px" }} src="5a902dbf7f96951c82922875.png" alt="App Store" /> */}
<img
  style={{ height: "50px", marginTop: "40px" }}
  src="ind4-appstore-btn.png"
  alt="App Store"
/>
<img
  style={{ height: "70px", marginTop: "30px" }}
  src="5a902dbf7f96951c82922875.png"
  alt="App Store"
/>

          </div>
        </div>

      </div>
    </section>

    </div>
  )
}

export default Hero
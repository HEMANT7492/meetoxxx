
import Nav from "./Nav"
import React, { useEffect, useRef } from "react";
import { FaPeopleArrows } from "react-icons/fa";
import Footer  from "./Footer"
const members = [
  {
    name: "Sarika Thakur",
    location: "London",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
  },
  {
    name: "Pari Parmar",
    location: "London",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  },
  {
    name: "Tulshi Jat",
    location: "London",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
  },
  {
    name: "Vijay Chouhan",
    location: "London",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    active: true
  }
];


const features = [
  {
    title: "Dating",
    text: "Women need More sleep Than Men Because Their Brains work Harder According",
    icon: "👥"
  },
  {
    title: "Great Advices",
    text: "Women need More sleep Than Men Because Their Brains work Harder According",
    icon: "📋"
  },
  {
    title: "24/7 Support",
    text: "Women need More sleep Than Men Because Their Brains work Harder According",
    icon: "💻"
  },
  {
    title: "Relationship",
    text: "Women need More sleep Than Men Because Their Brains work Harder According",
    icon: "👤"
  }
];

const About = () => {

      const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current.classList.add("show");
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);


  useEffect(() => {
    const cards = document.querySelectorAll(".featureCard");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach(card => observer.observe(card));
  }, []);

 const sectionReff = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionReff.current.classList.add("show");
        }
      },
      { threshold: 0.3 }
    );

    if (sectionReff.current) observer.observe(sectionReff.current);
    return () => observer.disconnect();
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
    <Nav />
                <section className="pageHeader">
      {/* Round Logo */}
      <div className="roundLogo">
        Fervor
      </div>

      {/* White Card */}
      <div className="headerCard">
        <h1>About Us</h1>

        <div className="breadcrumb">
          <a href="/">Home</a>
          <span>›</span>
          <strong>About Us</strong>
        </div>
      </div>
    </section>
</div>

 <section className="dating-section" ref={sectionRef}>
      <div className="dating-container">

        {/* LEFT IMAGE */}
        <div className="dating-image">
          <img
            src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
            alt="Dating"
          />

          {/* QUOTE CARD */}
          <div className="quote-card">
            <span className="quote-icon">❝</span>
            <p>
              The muscles in the intimate areas are same kind of muscles as any
              other muscle in the body. Also, intimate pain might show symptoms
              also exterior of the body.
            </p>
            <span className="author">– Diana Shumer</span>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="dating-content">
          <h2>
            Dating <span>BetterThan</span> Ever Before
          </h2>

          <div className="heart-line">
            <span className="heart">❤</span>
            <span className="line"></span>
          </div>

          <p>
            This theme extends default WordPress profiles. User can edit profile
            fields, upload photos, add favorites, view gifts and read messages,
            edit privacy settings without even seeing the WordPress back-end.
          </p>

          <p>
            This theme extends default WordPress profiles. User can edit profile
            fields, upload photos, add favorites, view gifts and read messages,
            edit privacy settings without even seeing the WordPress back-end.
          </p>

          <p>
            This theme extends default WordPress profiles. User can edit profile
            fields, upload photos, add favorites, view gifts.
          </p>
        </div>

      </div>
    </section>
  <section className="featuresSection">
      <div className="featuresGrid">
        {features.map((item, index) => (
          <div className="featureCard" key={index}>
            <div className="iconWrap">
              <span>{item.icon}</span>
            </div>

            <div className="cardContent">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  <section className="members-section" ref={sectionReff}>
      <h2>
        Awesome <span>Top</span> Members
      </h2>

      <div className="heart-divider">
        <span className="line"></span>
        <span className="heart">❤</span>
        <span className="line"></span>
      </div>

      <p className="subtitle">
        This theme extends default WordPress profiles. User can edit profile
        fields, upload photos, add favorites, view gifts and read messages, edit
        privacy settings without even seeing.
      </p>

      <div className="members-grid">
        {members.map((m, i) => (
          <div
            className={`member-card ${m.active ? "" : ""}`}
            key={i}
          >
            <img src={m.img} alt={m.name} />
            <div className="member-info">
              <h4  style={{ color:"white" }}>{m.name}</h4>
              <span style={{ color:"black" }}>{m.location}</span>
            </div>
          </div>
        ))}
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
      <Footer />
    </div>
  
  )
}

export default About
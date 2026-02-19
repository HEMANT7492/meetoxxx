import React, { useEffect, useRef } from "react";
import Footer from "./Footer"
import Nav from "./Nav"
const reviews = [
  {
    name: "Aarav Mehta",
    city: "Delhi",
    review:
      "This dating platform genuinely changed my life. I met someone amazing within weeks!",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Simran Kaur",
    city: "Chandigarh",
    review:
      "The experience feels safe, smooth, and premium. Profiles are real and meaningful.",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Rohit Sharma",
    city: "Mumbai",
    review:
      "I loved how easy it is to connect. Clean UI and great matching algorithm.",
    img: "https://randomuser.me/api/portraits/men/85.jpg"
  }
];

export default function DatingReviews() {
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

  return (
    
 <div>
    <Nav />
       <section className="review-section" ref={sectionRef}>
      <h2>
        Dating <span>Reviews</span>
      </h2>

      <div className="heart-divider">
        <span className="line"></span>
        <span className="heart">❤</span>
        <span className="line"></span>
      </div>

      <p className="review-subtitle">
        Real stories from real people who found love and meaningful connections.
      </p>

      <div className="review-grid">
        {reviews.map((r, i) => (
          <div className="review-card" key={i}>
            <img src={r.img} alt={r.name} />
            <p className="review-text">“{r.review}”</p>
            <h4>{r.name}</h4>
            <span>{r.city}</span>
          </div>
        ))}
      </div>
    </section>
    <Footer />
 </div>
  );
}

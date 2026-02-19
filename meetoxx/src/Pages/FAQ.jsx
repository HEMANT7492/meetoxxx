import React, { useEffect, useRef, useState } from "react";
import Nav from "./Nav"
import Footer from "./Footer"
const faqs = [
  {
    q: "Is this dating platform safe to use?",
    a: "Yes, your privacy and safety are our top priorities. All profiles are verified and protected with advanced security."
  },
  {
    q: "Can I chat without upgrading my account?",
    a: "You can browse profiles for free, but messaging features are available with a premium membership."
  },
  {
    q: "How do I find the right match?",
    a: "Our smart matching algorithm suggests compatible profiles based on your preferences and activity."
  },
  {
    q: "Can I hide my profile from others?",
    a: "Yes, you can control your visibility anytime from privacy settings."
  },
  {
    q: "Is customer support available 24/7?",
    a: "Absolutely! Our support team is available 24/7 to help you with any issues."
  }
];

export default function DatingFAQ() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(null);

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
     <section className="faq-section" ref={sectionRef}>
      <h2>
        Frequently Asked <span>Questions</span>
      </h2>

      <div className="heart-divider">
        <span className="line"></span>
        <span className="heart">❤</span>
        <span className="line"></span>
      </div>

      <div className="faq-container">
        {faqs.map((item, index) => (
          <div
            className={`faq-item ${active === index ? "active" : ""}`}
            key={index}
            onClick={() => setActive(active === index ? null : index)}
          >
            <div className="faq-question">
              <h4>{item.q}</h4>
              <span>{active === index ? "−" : "+"}</span>
            </div>

            <div className="faq-answer">
              <p>{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    <Footer />
   </div>
  );
}

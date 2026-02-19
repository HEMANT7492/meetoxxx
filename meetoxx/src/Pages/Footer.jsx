import React from "react";
import { IoLogoWhatsapp } from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa"; 
export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">

          {/* LEFT */}
          <div className="footer-col brand">
            <h2 className="logo">
              <span><   img src="WhatsApp_Image_2025-12-26_at_6.09.03_PM-removebg-preview (2).png" alt=""    /></span>
            </h2>
            <p>
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </p>

            <div className="social-icons">
              <i className="fab fa-whatsapp"><IoLogoWhatsapp />
</i>
              <i className="fab fa-instagram"><RiInstagramFill /></i>
              <i className="fab fa-facebook-f"><FaFacebook /></i>
              <i className="fab fa-twitter"><FaTwitter /></i>
            </div>
          </div>

          {/* MEMBERS */}
          <div className="footer-col">
            <h3>Featured Members</h3>

            <div className="member">
              <img src="members-img3.jpg" alt="" />
              <div>
                <h4>Samantha Lee</h4>
                <span className="active">Active</span>
              </div>
            </div>

            <div className="member">
              <img src="members-img4.jpg" alt="" />
              <div>
                <h4>Veena Doe</h4>
                <span>2 hour Ago</span>
              </div>
            </div>

            <div className="member">
              <img src="members-img2.jpg" alt="" />
              <div>
                <h4>ayman</h4>
                <span>3 hour Ago</span>
              </div>
            </div>
          </div>

          {/* LINKS */}
          <div className="footer-col">
            <h3>Contact & Support</h3>
            <ul className="footer-links">
       
              <li>Our Blogs</li>
              <li>FAQ</li>
           
            </ul>
          </div>

          {/* RECENT */}
          <div className="footer-col">
            <h3>Recent Activity</h3>

            <div className="recent">
              <img src="pexels-jonathanborba-18691758.jpg" alt="" />
              <div>
      
                <span>21 Jan, 2023</span>
              </div>
            </div>

            <div className="recent">
              <img src="pexels-leeloothefirst-4629892.jpg" alt="" />
              <div>
          
                <span>21 Feb, 2023</span>
              </div>
            </div>

            <div className="recent">
              <img src="pexels-jonathanborba-6187456.jpg" alt="" />
              <div>
      
                <span>21 March, 2023</span>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* BOTTOM */}
      <div className="footer-bottom">
        Copyright © 2023 Fervor. All Rights Reserved.
        <div className="scroll-top">↑</div>
      </div>
    </>
  );
}

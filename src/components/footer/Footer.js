// components/Footer.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Footer.css"; // Import CSS

const Footer = () => {
  return (
    <footer className="footer-bg">
      {/* MAIN FOOTER SECTION */}
      <div className="container py-5">
        <div className="row g-5 align-items-center">

          {/* COLUMN 1 - Logo & CTA */}
          <div className="col-lg-4 text-center text-lg-start">
            <img src="../../../logo.svg" alt="Logo Light" class="logo logo-light"/>
            <img src="../../../logo-white.svg" alt="Logo Dark" class="logo logo-dark"/>
            
            <h2 className="footer-heading">Ready to get started?</h2>
            <button className="btn btn-get-started mt-3">Get Started</button>
          </div>

          {/* COLUMN 2 - Support */}
          <div className="col-lg-4 ps-lg-5">
            <h5 className="footer-title">Support</h5>

            <p className="footer-label mb-1">Phone</p>
            <p className="footer-text mb-3">+(690) 2560 0020</p>

            <p className="footer-label mb-1">Email</p>
            <p className="footer-text mb-4">info@Venus.com</p>

            <div className="social-icons d-flex gap-3">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-linkedin"></i>
            </div>
          </div>

          {/* COLUMN 3 - Newsletter */}
          <div className="col-lg-4">
            <h5 className="footer-title">Subscribe newsletter</h5>
            <p className="footer-desc">
              To be updated with all the latest trends and product
            </p>

            <div className="newsletter-form d-flex mt-3">
              <input
                type="email"
                placeholder="Email*"
                className="form-control newsletter-input"
              />
              <button className="btn btn-subscribe">Subscribe</button>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div className="container py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start">

            <ul className="footer-menu list-unstyled d-flex flex-wrap gap-4 mb-3 mb-md-0">
              <li><a href="#">About</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Portfolio</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>

            <p className="copyright-text mb-3 mb-md-0">
              © All rights reserved. Made by <span>GetNextJs Templates</span> • Distributed by <span>ThemeWagon</span>
            </p>

            <button className="btn btn-template">
              Get This Template <i className="bi bi-arrow-up-right ms-2"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
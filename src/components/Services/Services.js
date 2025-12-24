// components/ServicesSection.js
import React from "react";
import "./Services.css";

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container-services">

        {/* Badge + Title */}
        <div className="text-center mb-5">
          <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
            <span className="green-dot"></span>
            <span className="badge-text">our services</span>
          </div>
          <h2 className="services-title">
            Services specifically designed to meet your business needs
          </h2>
        </div>

        {/* Services Cards */}
        <div className="row g-5">

          {/* Card 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div><img
                src="../../../ux-design-product_1.svg"
                alt="UX & Product Design"
                className="service-icon"
              /></div>
              <h3 className="service-card-title">UX & Product Design</h3>
              <p className="service-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
                <div><a href="#" className="service-link">
                Get Started
                <svg xmlns="" width="30" height="30" viewBox="0 0 50 50" className="arrow-icon">
                  <path fill="currentColor" d="m22.7 34.7l-1.4-1.4l8.3-8.3l-8.3-8.3l1.4-1.4l9.7 9.7z"></path>
                </svg>
              </a>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div><img
                src="../../../perfomance-optimization.svg"
                alt="Performance Optimization"
                className="service-icon"
              /></div>
              <h3 className="service-card-title">Performance Optimization</h3>
              <p className="service-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div><a href="#" className="service-link">
                Get Started
                <svg xmlns="" width="30" height="30" viewBox="0 0 50 50" className="arrow-icon">
                  <path fill="currentColor" d="m22.7 34.7l-1.4-1.4l8.3-8.3l-8.3-8.3l1.4-1.4l9.7 9.7z"></path>
                </svg>
              </a></div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <div><img
                src="../../../ux-design-product_2.svg"
                alt="UX & Products Design"
                className="service-icon"
              />
              </div>
              <h3 className="service-card-title">UX & Products Design</h3>
              <p className="service-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div><a href="#" className="service-link">
                Get Started
                <svg xmlns="" width="30" height="30" viewBox="0 0 50 50" className="arrow-icon">
                  <path fill="currentColor" d="m22.7 34.7l-1.4-1.4l8.3-8.3l-8.3-8.3l1.4-1.4l9.7 9.7z"></path>
                </svg>
              </a></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
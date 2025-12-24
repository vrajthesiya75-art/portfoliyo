// components/Home.js or pages/index.js
import React, { useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

export default function Home() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      cursor.style.transform = `translate(${x}px, ${y}px)`;
    };

    const statItems = document.querySelectorAll(".stat-item");

    statItems.forEach((item) => {
      item.addEventListener("mousemove", handleMouseMove);
      item.addEventListener("mouseenter", () => {
        cursor.style.opacity = "1";
        cursor.style.transform = "translate(-50%, -50%) scale(1)";
      });
      item.addEventListener("mouseleave", () => {
        cursor.style.opacity = "0";
        cursor.style.transform = "translate(-50%, -50%) scale(0.8)";
      });
    });

    return () => {
      statItems.forEach((item) => {
        item.removeEventListener("mousemove", handleMouseMove);
      });
    };
  }, []);
  return (
    <section className="hero-section" id="home">
      <div className="container-home">
        <div className="row align-items-center g-5">
          {/* Left Content */}
          <div className="col-lg-6">
            <div className="hero-content">
              {/* Build Everything Badge */}
              <div className="badge-build d-flex align-items-center gap-2 mb-4">
                <span className="dot"></span>
                <span>build everything</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-midnight_text font-bold dark:text-white text-4xl  md:text-5xl md:leading-[1.15]">
                Unveiling My Professional Odyssey:
                <br />
                Portfolio Highlights
              </h1>

              {/* Description */}
              <p className="hero-desc">
                A brief introduction about myself and my professional
                objectives.
              </p>

              {/* CTA Button */}
              <a href="#learn-more" className="btn-get-started">
                Get Started
              </a>
            </div>
            {/* Avatars + Help Text */}
            <div className="d-flex align-items-center gap-4">
              <div className="avatar-stack">
                <img
                  src="../../../images/hero-profile-1.jpg"
                  alt="expert"
                  className="avatar"
                />
                <img
                  src="../../../images/hero-profile-2.jpg"
                  alt="expert"
                  className="avatar"
                />
                <img
                  src="../../../images/hero-profile-3.jpg"
                  alt="expert"
                  className="avatar"
                />
              </div>

              <p className="text-white-50 mb-0 small">
                Need help?{" "}
                <a
                  href="#"
                  className="text-primary text-decoration-none fw-medium"
                >
                  Contact our experts
                </a>{" "}
                <br />
                Tell us about your project
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center text-lg-end">
            <div className="hero-image-wrapper">
              <img
                src="../../../images/home-image.png"
                alt="Professional working"
                className="hero-image img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

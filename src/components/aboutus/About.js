import React, { useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";


export default function Abut() {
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

  const progressRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            progressRefs.current.forEach((bar) => {
              if (bar) {
                const width = bar.dataset.width;
                bar.style.width = width;
              }
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    const section = document.querySelector(".about-section");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);
  return (
     <>
     <section className="stats-section">
      {/* Custom Cursor - Hidden by default */}
      <div className="custom-cursor" ref={cursorRef}></div>

      <div className="container-about">
        <div className="stats-grid">

          {/* Stat 1 */}
          <div className="stat-item">
            <img src="../../../star.svg" alt="Star" width="48" height="48" />
            <h3 className="stat-number">4.86</h3>
            <p className="stat-text">
              Out of 5 stars from 3896 reviews on Google platform
            </p>
          </div>

          {/* Stat 2 */}
          <div className="stat-item">
            <img src="../../../admin.svg" alt="Clients" width="48" height="48" />
            <h3 className="stat-number">364</h3>
            <p className="stat-text">
              Client testimonials received in the year 2021
            </p>
          </div>

          {/* Stat 3 */}
          <div className="stat-item">
            <img src="../../../bag.svg" alt="Revenue" width="48" height="48" />
            <h3 className="stat-number">45M+</h3>
            <p className="stat-text">
              Revenue generated through new projects & marketing
            </p>
          </div>

        </div>
      </div>
    </section>
    <section className="about-section py-5" id="about">
      <div className="container-about">
        <div className="row align-items-center g-5">

          {/* Left Side - Phone Image */}
          <div className="col-lg-6 text-center text-lg-start">
            <img
              src="../../../images/progress-work.png"
              alt="Mobile Payment App"
              className="img-fluid about-phone"
            />
          </div>

          {/* Right Side - Content + Progress Bars */}
          <div className="col-lg-6">
            {/* Badge */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="green-dot"></span>
              <span className="badge-text">build everything</span>
            </div>

            {/* Title */}
            <h2 className="about-title">
              Build amazing websites and<br />
              landing pages with ease
            </h2>

            {/* Description */}
            <p className="about-desc mb-5">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.
            </p>

            {/* Progress Bars */}
            <div className="progress-container">

              <div className="progress-item mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <span className="progress-label">UX Research and Testing</span>
                  <span className="progress-value">95%</span>
                </div>
                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    data-width="95%"
                    ref={(el) => progressRefs.current[0] = el}
                  ></div>
                </div>
              </div>

              <div className="progress-item mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <span className="progress-label">Product Management</span>
                  <span className="progress-value">84%</span>
                </div>
                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    data-width="84%"
                    ref={(el) => progressRefs.current[1] = el}
                  ></div>
                </div>
              </div>

              <div className="progress-item">
                <div className="d-flex justify-content-between mb-2">
                  <span className="progress-label">UI & Visual Design</span>
                  <span className="progress-value">90%</span>
                </div>
                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    data-width="90%"
                    ref={(el) => progressRefs.current[2] = el}
                  ></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
    </>
    );
}
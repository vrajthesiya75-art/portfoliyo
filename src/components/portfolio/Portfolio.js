

// components/PortfolioSection.js
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Portfolio.css";

export default function Portfolio() {
  const portfolioItems = [
    {
      title: "Summit Partners",
      designation: "Designation",
      img: "../../../images/panda-logo.png",
      link: "#",
    },
    {
      title: "Apex Strategies",
      designation: "Designation",
      img: "../../../images/roket-squred.png",
      link: "#",
      staggered: true,
    },
    {
      title: "Cozycasa",
      designation: "Designation",
      img: "../../../images/cozycasa.png",
      link: "#",
    },
    {
      title: "Mars",
      designation: "Designation",
      img: "../../../images/mars.png",
      link: "#",
      staggered: true,
    },
    {
      title: "Everyday Humans",
      designation: "Designation",
      img: "../../../images/humans.png",
      link: "#",
    },
    {
      title: "Panda Logo",
      designation: "Designation",
      img: "../../../images/panda-logo.png",
      link: "#",
      staggered: true,
    },
    {
      title: "Fusion Dynamics",
      designation: "Designation",
      img: "../../../images/humans.png",
      link: "#",
    },
    {
      title: "InnovateX Ventures",
      designation: "Designation",
      img: "../../../images/cozycasa.png",
      link: "#",
      staggered: true,
    },
  ];

  // Helper: returns whether the original item (realIndex) should get the stagger
  const shouldStagger = (realIndex) => {
    // never stagger the last original item
    const shouldStagger = (realIndex) => {
      return Boolean(portfolioItems[realIndex].staggered);
    };

    // otherwise stagger only if the data says so
    return Boolean(portfolioItems[realIndex].staggered);
  };

  return (
    <>
    <section className="portfolio-section" id="portfolio">
      <div className="container-portfolio text-center">
        <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
          <span className="green-dot"></span>
          <span className="badge-text">Portfolio</span>
        </div>

        <h2 className="portfolio-title">Explore my portfolio showcase</h2>

        <p className="portfolio-desc">
          Dive into a curated collection of my finest work, showcasing expertise
          across various industries.
        </p>

        <div className="portfolio-slider mt-5">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={5}
            centeredSlides={false}
            loop={true}
            speed={600}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
              reverseDirection: false,
            }}
            allowTouchMove={false}
            breakpoints={{
              320: { slidesPerView: 1.5, spaceBetween: 20 },
              640: { slidesPerView: 2.2, spaceBetween: 25 },
              768: { slidesPerView: 3, spaceBetween: 30 },
              1024: { slidesPerView: 3.5, spaceBetween: 35 },
              1280: { slidesPerView: 4, spaceBetween: 40 },
            }}
          >
            {[...portfolioItems, ...portfolioItems].map((item, index) => {
              const realIndex = index % portfolioItems.length; // index in original array
              const isStaggered = shouldStagger(realIndex);

              // Use original data for display (safe)
              const original = portfolioItems[realIndex];

              return (
                <SwiperSlide
                  key={`slide-${index}`}
                  data-original-index={realIndex}
                >
                  <a href={original.link} className="portfolio-card-link">
                    <div
                      className={`portfolio-card ${
                        isStaggered ? "staggered" : ""
                      }`}
                    >
                      <div className="portfolio-img-wrapper">
                        <img
                          src={original.img}
                          alt={original.title}
                          className="portfolio-img"
                        />
                      </div>
                      <h4 className="portfolio-card-title">{original.title}</h4>
                      <p className="portfolio-designation">
                        {original.designation}
                      </p>
                    </div>
                  </a>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
    <section id="testimonials" class="testimonial-section">
  <div class="container">
    <img 
      src="../../../images/hero-image.png" 
      alt="Happy customer" 
      class="testimonial-image"
    />
    
    <blockquote class="testimonial-quote">
      Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip exea commodo consequat.
    </blockquote>
    
    <div class="testimonial-author">
      <strong>Jonathan Diesel</strong>
      <p>Happy Customer, Apple inc</p>
    </div>
  </div>
</section>
    </>
  );
}

import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section
      className="contact-section overflow-x-hidden bg-darkmode"
      id="contact"
    >
      <div className="contact-container">
        <div className="contact-grid">
          {/* Left Side */}
          <div className="contact-info">
            <div className="status">
              <span className="status-dot"></span>
              <span>build everything</span>
            </div>
            <h2>
              Let’s discuss about your project and take it the next level.
            </h2>

            <div className="contact-details">
              <div className="item">
                <span>Phone</span>
                <p>+323-25-8964</p>
              </div>
              <div className="item">
                <span>Email</span>
                <p>me@landingpro.com</p>
              </div>
              <div className="item full">
                <span>Location</span>
                <p>Mark Avenue, Dalls Road, New York</p>
              </div>
            </div>

            <div className="trusted-by">
              <p>Trusted by</p>
              <div className="trusted-logos">
                <img src="../../../images/google-pay.png" alt="Google Pay" />
                <img
                  src="../../../images/play-juction.png"
                  alt="Play Junction"
                />
                <img src="../../../images/stripe.png" alt="Stripe" />
                <img src="../../../images/wise.png" alt="Wise" />
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="form-wrapper">
            <div className="form-card">
              <h2>Start the project</h2>
              <form className="contact-form">
                <div className="name-fields">
                  <input type="text" placeholder="First name" />
                  <input type="text" placeholder="Last name" />
                </div>
                <input type="email" placeholder="youremail@website.com" />
                <input type="text" placeholder="Country" />
                <textarea placeholder="Let us know about your project"></textarea>

                <div className="checkbox-group">
                  <input type="checkbox" id="terms" />
                  <label htmlFor="terms" className="checkbox-text">
                    I have read and acknowledge the <a>Terms and Conditions</a>
                  </label>
                </div>

                <button type="submit" className="submit-btn">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

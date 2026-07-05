import React from "react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main>
      {/* Breadcrumb Area */}
      <section 
        className="breadcrumb-area d-flex align-items-center" 
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-10 col-md-12">
              <div className="breadcrumb-wrap text-left">
                <div className="breadcrumb-title mb-30">
                  <h2>About Us</h2>
                  <p style={{ color: "#ffffff", fontSize: "16px", maxWidth: "600px", marginTop: "15px", lineHeight: "1.6", fontWeight: "400" }}>
                    Learn more about our mission, values, and 35 years of premium real estate experience in delivering world-class luxury loft and apartment projects.
                  </p>
                </div>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb pl-0">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">About Us</li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Main Info */}
      <section id="about" className="about-area pt-120 pb-120 p-relative">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 mb-5 mb-lg-0">
              <div className="s-about-img p-relative">
                <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80" alt="About showcase" style={{ borderRadius: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }} />
                <div className="about-text second-about">
                  <span>35 years of <br /> experience</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="about-content s-about-content pl-30">
                <div className="about-title second-atitle">
                  <span>About Us</span>
                  <h2>Welcome To Our Relxtower</h2>
                  <p><span></span>We provide an essential service for you</p>
                </div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
                  aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis
                  aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde
                  omnis iste natus error sit voluptatem accusantium doloremque laudantiue.
                </p>
                <Link to="/contact" className="btn mt-3">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="cta-area cta-bg pt-120 pb-120" 
        style={{ backgroundImage: "url(https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/bg/cta_bg02.jpg)" }}
      >
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-12">
              <div className="section-title cta-title text-center mb-0">
                <p>Don’t hesitate to contact us</p>
                <h2>MAKE AN APPOINTMENT NOW</h2>
                <h3>666 888 0000</h3>
                <div className="cta-btn s-cta-btn mt-30">
                  <Link to="/contact" className="btn">Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <div className="counter-area pt-120 pb-90">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-sm-6 text-center mb-4 mb-lg-0">
              <div className="single-counter">
                <i className="fas fa-ruler-combined"></i>
                <span className="count">2543</span>
                <p>Square Feet</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 text-center mb-4 mb-lg-0">
              <div className="single-counter">
                <i className="fas fa-bath"></i>
                <span className="count">4</span>
                <p>Bathrooms</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 text-center mb-4 mb-sm-0">
              <div className="single-counter">
                <i className="fas fa-bed"></i>
                <span className="count">6</span>
                <p>Bedrooms</p>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 text-center">
              <div className="single-counter">
                <i className="fas fa-car"></i>
                <span className="count">4</span>
                <p>Car parking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

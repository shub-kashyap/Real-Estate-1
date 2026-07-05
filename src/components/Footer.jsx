import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer-bg footer-p pt-100 pb-80">
      <div className="footer-top pb-30">
        <div className="container">
          <div className="row justify-content-between">
            {/* Column 1: Brand details and social icons */}
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12 mb-30">
              <div className="footer-widget mb-30">
                <div className="logo mb-35">
                  <Link to="/">
                    <img 
                      src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/03/large-logo.png" 
                      alt="RelxTower Logo" 
                      style={{ maxHeight: "40px" }}
                    />
                  </Link>
                </div>
                <div className="footer-text mb-20">
                  <p style={{ fontSize: "14px", lineHeight: "1.7" }}>
                    Pellentesque habitant morbi tristique senectus et netus et fames ac turpis egestas. 
                    Vestibulum tortor quam, feugiat vitae, tempor sit amet, ante. Donec eu libero sit amet 
                    quam egestas semper. mi vitae est.
                  </p>
                </div>
                <div className="footer-social">
                  <span>Follow Us</span>
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                  <a href="#"><i className="fab fa-google-plus-g"></i></a>
                </div>
              </div>
            </div>

            {/* Column 2: Company news navigation links */}
            <div className="col-xl-2 col-lg-2 col-md-6 col-sm-6 mb-30">
              <div className="footer-widget mb-30">
                <div className="f-widget-title">
                  <h5>Company News</h5>
                </div>
                <div className="footer-link">
                  <ul>
                    <li><Link to="/about">Partners</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/contact">Career</Link></li>
                    <li><Link to="/about">Reviews</Link></li>
                    <li><Link to="/about">Terms &amp; Conditions</Link></li>
                    <li><Link to="/contact">Help</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Column 3: Useful internal link references */}
            <div className="col-xl-2 col-lg-2 col-md-6 col-sm-6 mb-30">
              <div className="footer-widget mb-30">
                <div className="f-widget-title">
                  <h5>Useful Links</h5>
                </div>
                <div className="footer-link">
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/services">Services</Link></li>
                    <li><Link to="/apartments">Project</Link></li>
                    <li><Link to="/about">Our Team</Link></li>
                    <li><Link to="/news">Latest News</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Column 4: Contact Info (address, phone, email, working hours) */}
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12 mb-30">
              <div className="footer-widget mb-30">
                <div className="f-widget-title">
                  <h5>Contact Info</h5>
                </div>
                <div className="footer-link">
                  <ul className="footer-contact-list" style={{ listStyle: "none", padding: 0 }}>
                    <li style={{ color: "#a5a5a5", fontSize: "14px", marginBottom: "15px", display: "flex", alignItems: "flex-start" }}>
                      <i className="fas fa-map-marker-alt" style={{ color: "#d29751", marginTop: "4px", marginRight: "12px", width: "16px", fontSize: "15px" }}></i>
                      <span>380 St Kilda Road, Melbourne, VIC 3004, Australia</span>
                    </li>
                    <li style={{ color: "#a5a5a5", fontSize: "14px", marginBottom: "15px", display: "flex", alignItems: "center" }}>
                      <i className="fas fa-phone-alt" style={{ color: "#d29751", marginRight: "12px", width: "16px", fontSize: "15px" }}></i>
                      <span>666 888 0000</span>
                    </li>
                    <li style={{ color: "#a5a5a5", fontSize: "14px", marginBottom: "15px", display: "flex", alignItems: "center" }}>
                      <i className="fas fa-envelope" style={{ color: "#d29751", marginRight: "12px", width: "16px", fontSize: "15px" }}></i>
                      <a href="mailto:support@example.com" style={{ color: "#a5a5a5", textDecoration: "none" }}>support@example.com</a>
                    </li>
                    <li style={{ color: "#a5a5a5", fontSize: "14px", display: "flex", alignItems: "flex-start" }}>
                      <i className="far fa-clock" style={{ color: "#d29751", marginTop: "4px", marginRight: "12px", width: "16px", fontSize: "15px" }}></i>
                      <span>Mon - Fri: 09:00 - 18:30 (Sat: 15:30)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom copyright section */}
      <div className="copyright-wrap">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="copyright-text text-center">
                <p>© 2021 @ Relxtower All design Zcube.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

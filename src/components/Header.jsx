import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMobileMenu();
  };

  return (
    <>
      <header className="header-area">
        {/* Top Header info (Hidden on Mobile) */}
        <div className="header-top second-header d-none d-md-block">
          <div className="container">
            <div class="row align-items-center">
              <div class="col-lg-6 col-md-4">
                <div class="wellcome-text text-center text-lg-left">
                  <p>Welcome to our Relxtower.</p>
                </div>
              </div>
              <div class="col-lg-6 col-md-8 d-none d-lg-block">
                <div class="header-cta text-right">
                  <ul>
                    <li>
                      <i class="fas fa-phone-alt"></i>
                      <span>+8 12 3456897</span>
                    </li>
                    <li>
                      <i class="far fa-envelope"></i>
                      <span>info@example.com</span>
                    </li>
                    <li>
                      <i class="far fa-clock"></i>
                      <span>Mon-Fri: 8am - 7pm</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu/Navbar Area */}
        <div id="header-sticky" className={`menu-area ${isSticky ? "sticky-header" : ""}`}>
          <div className="container">
            <div className="second-menu">
              <div className="row align-items-center">
                {/* Logo column */}
                <div className="col-xl-2 col-lg-2 col-8">
                  <div className="logo">
                    <Link to="/">
                      <img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/03/large-logo.png" alt="logo" />
                    </Link>
                  </div>
                </div>

                {/* Navbar links & Mobile hamburger column */}
                <div className="col-xl-10 col-lg-10 col-4">
                  {/* Mobile toggle button (hamburger) */}
                  <div className="responsive" onClick={toggleMobileMenu}>
                    <i className="fas fa-bars"></i>
                  </div>

                  {/* Main Desktop Navbar */}
                  <div className="main-menu text-right">
                    <nav id="mobile-menu">
                      <ul>
                        <li className={isActive("/")}><Link to="/" onClick={handleNavClick}>Home</Link></li>
                        <li className={isActive("/about")}><Link to="/about" onClick={handleNavClick}>About</Link></li>
                        <li className={isActive("/services")}><Link to="/services" onClick={handleNavClick}>Services</Link></li>
                        <li className={isActive("/apartments")}><Link to="/apartments" onClick={handleNavClick}>Apartments</Link></li>
                        <li className={isActive("/gallery")}><Link to="/gallery" onClick={handleNavClick}>Gallery</Link></li>
                        <li className={isActive("/news")}><Link to="/news" onClick={handleNavClick}>News</Link></li>
                        <li className={isActive("/contact")}><Link to="/contact" onClick={handleNavClick}>Contact</Link></li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Slideout Offcanvas Drawer Menu for Mobile */}
      <div className={`offcanvas-menu ${isMobileOpen ? "active" : ""}`}>
        <div className="menu-close" onClick={closeMobileMenu}>
          <i className="fas fa-times"></i>
        </div>
        <ul>
          <li><Link to="/" onClick={handleNavClick}>Home</Link></li>
          <li><Link to="/about" onClick={handleNavClick}>About</Link></li>
          <li><Link to="/services" onClick={handleNavClick}>Services</Link></li>
          <li><Link to="/apartments" onClick={handleNavClick}>Apartments</Link></li>
          <li><Link to="/gallery" onClick={handleNavClick}>Gallery</Link></li>
          <li><Link to="/news" onClick={handleNavClick}>News</Link></li>
          <li><Link to="/contact" onClick={handleNavClick}>Contact</Link></li>
        </ul>
      </div>

      {/* Dimmed overlay when Mobile slide drawer is active */}
      <div 
        className={`offcanvas-overly ${isMobileOpen ? "active" : ""}`} 
        onClick={closeMobileMenu}
      ></div>
    </>
  );
}

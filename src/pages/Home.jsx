import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Lightbox from "../components/Lightbox";

export default function Home() {
  // Hero Slider state with beautiful high-quality Unsplash real estate images
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      bg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      title: "Discover Modern\nBuilding Design.",
      price: "₹1,78,680",
      quoteLink: "/apartments",
      videoUrl: "https://www.youtube.com/watch?v=iWKu6WNFf9M"
    },
    {
      bg: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      title: "Exclusive Luxury\nLiving Spaces.",
      price: "₹2,78,680",
      quoteLink: "/apartments",
      videoUrl: "https://www.youtube.com/watch?v=iWKu6WNFf9M"
    }
  ];

  // Testimonials Slider state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      quote: "Nam liber tempor cum soluta nobis eleifend option congue is nihil imper per tem por legere me doming vulputate velit esse molestie soluta nobis eleifend option congue is nihil imper per tem por legere me doming vulputate velit esse molestie soluta nobis eleifend option congue is nihil imper.",
      author: "Mr Jone Dose",
      role: "Web Developer",
      avatar: "https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/testimonial/testi_avatar.png"
    },
    {
      quote: "Nam liber tempor cum soluta nobis eleifend option congue is nihil imper per tem por legere me doming vulputate velit esse molestie soluta nobis eleifend option congue is nihil imper per tem por legere me doming vulputate velit esse molestie soluta nobis eleifend option congue is nihil imper.",
      author: "Margie R. Robinson",
      role: "Web Developer",
      avatar: "https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/testimonial/testi_avatar.png"
    }
  ];

  // Floor plans tabs switcher state
  const [activePlanTab, setActivePlanTab] = useState("penthouse");
  const plans = {
    penthouse: {
      desc: "There are many variations of passages of psum available, but the majority have alteration in some form, by injected humour, or randomised words which don't look even believable.",
      subdesc: "If you are going to use a passage of lorem ipsum is simply free text, you need to be sure there isn't anything embarrassing hidden.",
      floor: "6",
      rooms: "7",
      area: "2800",
      parking: "1",
      price: "₹2,500/Month",
      chart: "https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg"
    },
    studio: {
      desc: "There are many variations of passages of psum available, but the majority have alteration in some form, by injected humour, or randomised words which don't look even believable.",
      subdesc: "If you are going to use a passage of lorem ipsum is simply free text, you need to be sure there isn't anything embarrassing hidden.",
      floor: "10",
      rooms: "5",
      area: "2500",
      parking: "1",
      price: "₹3,500/Month",
      chart: "https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg"
    },
    duplex: {
      desc: "There are many variations of passages of psum available, but the majority have alteration in some form, by injected humour, or randomised words which don't look even believable.",
      subdesc: "If you are going to use a passage of lorem ipsum is simply free text, you need to be sure there isn't anything embarrassing hidden.",
      floor: "25",
      rooms: "18",
      area: "2800",
      parking: "1",
      price: "₹1,12,999/Month",
      chart: "https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg"
    },
    doubleheight: {
      desc: "There are many variations of passages of psum available, but the majority have alteration in some form, by injected humour, or randomised words which don't look even believable.",
      subdesc: "If you are going to use a passage of lorem ipsum is simply free text, you need to be sure there isn't anything embarrassing hidden.",
      floor: "16",
      rooms: "5",
      area: "1800",
      parking: "1",
      price: "₹3,000/Month",
      chart: "https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg"
    }
  };

  // Lightbox modal state
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    mediaUrl: "",
    type: "image"
  });

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitStatus, setSubmitStatus] = useState("");

  // Slide changes intervals
  useEffect(() => {
    const heroInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => {
      clearInterval(heroInterval);
      clearInterval(testimonialInterval);
    };
  }, []);

  const openMedia = (url, type) => {
    setLightbox({
      isOpen: true,
      mediaUrl: url,
      type: type
    });
  };

  const closeMedia = () => {
    setLightbox({
      isOpen: false,
      mediaUrl: "",
      type: "image"
    });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setSubmitStatus("Please fill in all required fields.");
      return;
    }
    setSubmitStatus("Sending message...");
    
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          subject: contactForm.subject || "RelxTower Website Inquiry",
          message: contactForm.message
        })
      });
      
      const result = await response.json();
      if (response.ok && result.success) {
        setSubmitStatus("Thank you! Your message has been sent successfully.");
        setContactForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("Submission failed: " + (result.message || "Unknown error occurred."));
      }
    } catch (error) {
      setSubmitStatus("An error occurred: " + error.message);
    }
  };

  const homeServices = [
    {
      title: "Dedicated Production & Planning Teams",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inc ididunt ut labore.",
      img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      icon: "fas fa-bullhorn"
    },
    {
      title: "We’re Here To Make You Successful",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inc ididunt ut labore.",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      icon: "far fa-building"
    },
    {
      title: "Premium, Fresh Cuisine Made Onsite",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inc ididunt ut labore.",
      img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
      icon: "fas fa-home"
    },
    {
      title: "Flexible, Contemporary & Included Spaces",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inc ididunt ut labore.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      icon: "fas fa-map-marked-alt"
    },
    {
      title: "Human-Centered Design Friendly Spaces",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inc ididunt ut labore.",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      icon: "fas fa-warehouse"
    },
    {
      title: "Broker Cutting-Edge And Technology",
      desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inc ididunt ut labore.",
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
      icon: "far fa-comments"
    }
  ];

  return (
    <>
      <main>
        {/* 1. Hero Slider Section */}
        <section id="home" className="slider-area fix p-relative">
          <div className="slider-active">
            <div 
              className="single-slider slider-bg d-flex align-items-center" 
              style={{ 
                backgroundImage: `url(${slides[currentSlide].bg})`,
                transition: "background-image 0.8s ease-in-out"
              }}
            >
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-8 col-md-12">
                    <div className="slider-content s-slider-content text-left">
                      <span className="wow fadeInUp">Single Property</span>
                      <h2 style={{ whiteSpace: "pre-line" }}>{slides[currentSlide].title}</h2>
                      <ul>
                        <li>
                          <i className="fas fa-bed"></i>
                          <span>3 Bedrooms.</span>
                        </li>
                        <li>
                          <i className="fas fa-drafting-compass"></i>
                          <span>2500 Sq.Ft</span>
                        </li>
                        <li>
                          <i className="fas fa-bath"></i>
                          <span>4 Bathrooms</span>
                        </li>
                        <li>
                          <i className="fas fa-car"></i>
                          <span>Car parking</span>
                        </li>
                      </ul>
                      <div className="slider-btn mt-4">
                        <Link to={slides[currentSlide].quoteLink} className="btn ss-btn">Get a Quote</Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-12">
                    <div className="slider-price">
                      <h3>Price:</h3>
                      <h2>{slides[currentSlide].price}</h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Custom dots indicator for hero slider */}
          <div className="slider-dots">
            {slides.map((_, i) => (
              <span 
                key={i} 
                className={`slider-dot ${currentSlide === i ? "active" : ""}`}
                onClick={() => setCurrentSlide(i)}
              />
            ))}
          </div>
        </section>

        {/* 2. About Us Section */}
        <section id="about" className="about-area pt-120 pb-120 p-relative">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12 mb-5 mb-lg-0">
                <div className="s-about-img p-relative">
                  <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" alt="RelxTower showcase" style={{ borderRadius: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }} />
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
                  <Link to="/about" className="btn mt-3">Get Started</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Stats Counter Section */}
        <section 
          className="counter-area pt-120 pb-90" 
          style={{ 
            backgroundImage: "url(https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80)",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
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
        </section>

        {/* 4. Interior Views Section (Gallery Carousel Preview with distinct real estate images) */}
        <section id="services" className="services-area pt-120 pb-120">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="section-title text-center">
                  <span>Best Work</span>
                  <h2>Interior Views</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="single-services">
                  <div className="services-thumb cursor-pointer" onClick={() => openMedia("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80", "image")}>
                    <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" alt="Interior View" style={{ height: "250px", objectFit: "cover" }} />
                  </div>
                  <div className="services-content">
                    <small>Explore Now</small>
                    <h4><Link to="/apartments">Luxury Apartment</Link></h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="single-services">
                  <div className="services-thumb cursor-pointer" onClick={() => openMedia("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80", "image")}>
                    <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" alt="Interior View" style={{ height: "250px", objectFit: "cover" }} />
                  </div>
                  <div className="services-content">
                    <small>Explore Now</small>
                    <h4><Link to="/apartments">One Room Apartment</Link></h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="single-services">
                  <div className="services-thumb cursor-pointer" onClick={() => openMedia("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80", "image")}>
                    <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" alt="Interior View" style={{ height: "250px", objectFit: "cover" }} />
                  </div>
                  <div className="services-content">
                    <small>Explore Now</small>
                    <h4><Link to="/apartments">Deluxe Apartment</Link></h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Sell Properties Section */}
        <section className="choose-area pt-120 pb-120" style={{ background: "#f5f5f5" }}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6 col-lg-12 mb-5 mb-xl-0">
                <div className="s-about-img p-relative">
                  <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80" alt="Showcase property" style={{ borderRadius: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }} />
                </div>
              </div>
              <div className="col-xl-6 col-lg-12">
                <div className="choose-wrap">
                  <div className="section-title left-align mb-35 text-left">
                    <span>Best Place</span>
                    <h2 className="d-block text-left">For Sell Properties</h2>
                  </div>
                  <div className="choose-content">
                    <p>
                      Pellentesque habitant morbi tristique senectus et netus et fames ac turpis egestas. 
                      Vestibulum tortor quam, feugiat vitae, tempor sit amet, ante. Donec eu libero sit amet 
                      quam egestas semper. mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien.
                    </p>
                    <div className="choose-list mt-20 mb-20">
                      <ul>
                        <li>
                          <i className="fas fa-bed"></i>
                          <span>3 Bedrooms.</span>
                        </li>
                        <li>
                          <i className="fas fa-pencil-ruler"></i>
                          <span>Square Feet</span>
                        </li>
                        <li>
                          <i className="fas fa-bath"></i>
                          <span>Bedrooms</span>
                        </li>
                        <li>
                          <i className="fas fa-car"></i>
                          <span>Car parking</span>
                        </li>
                      </ul>
                    </div>
                    <h3>Price:</h3>
                    <h2>₹1,78,680</h2>
                    <div className="choose-btn mt-30">
                      <Link to="/contact" className="btn">Contact Us</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Services list (What We Do - Updated with Card Images and floating icons) */}
        <section id="services-list" className="services-area services-bg services-two pt-120 pb-90">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="section-title text-center">
                  <span>our services</span>
                  <h2>What We Do</h2>
                </div>
              </div>
            </div>
            <div className="row">
              {homeServices.map((srv, index) => (
                <div className="col-lg-4 col-md-6 mb-30" key={index}>
                  <div className="s-single-services p-0" style={{ borderRadius: "8px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", background: "#fff" }}>
                    <div className="services-thumb" style={{ height: "200px", overflow: "hidden" }}>
                      <img src={srv.img} alt={srv.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div className="second-services-content2 p-4" style={{ position: "relative" }}>
                      <div className="services-ico2" style={{ 
                        position: "absolute", 
                        right: "20px", 
                        top: "-25px", 
                        background: "#d29751", 
                        color: "#fff",
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                        boxShadow: "0 4px 10px rgba(210, 151, 81, 0.4)",
                        zIndex: "10"
                      }}>
                        <i className={srv.icon} style={{ position: "static", lineHeight: "50px", width: "auto", height: "auto", fontSize: "20px", color: "#ffffff", margin: 0, padding: 0 }}></i>
                      </div>
                      <h5 style={{ fontSize: "17px", fontWeight: "600", marginBottom: "15px", paddingRight: "35px" }}>{srv.title}</h5>
                      <p style={{ fontSize: "14px", color: "#666", lineHeight: "1.6", margin: "0" }}>{srv.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. CTA Banner Section */}
        <section 
          className="cta-area cta-bg pt-120 pb-120" 
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80)" }}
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

        {/* 8. Apartment Plans Tabs */}
        <section className="apartments pt-120 pb-90">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="section-title text-center">
                  <span>Our Plans</span>
                  <h2>Apartments Plans</h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center mb-5">
              <div className="col-lg-8">
                <nav className="d-flex justify-content-center">
                  <div className="nav nav-tabs nav-fill" role="tablist">
                    <button 
                      className={`nav-item nav-link border-0 ${activePlanTab === "penthouse" ? "active" : ""}`}
                      onClick={() => setActivePlanTab("penthouse")}
                    >
                      Penthouse
                    </button>
                    <button 
                      className={`nav-item nav-link border-0 ${activePlanTab === "studio" ? "active" : ""}`}
                      onClick={() => setActivePlanTab("studio")}
                    >
                      Studio
                    </button>
                    <button 
                      className={`nav-item nav-link border-0 ${activePlanTab === "duplex" ? "active" : ""}`}
                      onClick={() => setActivePlanTab("duplex")}
                    >
                      Duplex
                    </button>
                    <button 
                      className={`nav-item nav-link border-0 ${activePlanTab === "doubleheight" ? "active" : ""}`}
                      onClick={() => setActivePlanTab("doubleheight")}
                    >
                      Double Height
                    </button>
                  </div>
                </nav>
              </div>
            </div>
            <div className="tab-content py-3 px-3 px-sm-0 mt-3">
              <div className="row">
                <div className="col-lg-6">
                  <p>{plans[activePlanTab].desc}</p>
                  <p>{plans[activePlanTab].subdesc}</p>
                  <ul>
                    <li>FLOOR NO <span className="after">{plans[activePlanTab].floor}</span></li>
                    <li>ROOMS <span className="after">{plans[activePlanTab].rooms}</span></li>
                    <li>TOTAL AREA / SQFT <span className="after">{plans[activePlanTab].area}</span></li>
                    <li>PARKING <span className="after">{plans[activePlanTab].parking}</span></li>
                    <li>PRICE <span className="after">{plans[activePlanTab].price}</span></li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <div className="apartments-img cursor-pointer" onClick={() => openMedia(plans[activePlanTab].chart, "image")}>
                    <img src={plans[activePlanTab].chart} alt="Floor Chart" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Availability Table Section */}
        <section className="apartments pt-120 pb-90" style={{ background: "#f5f5f5" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="section-title text-center">
                  <span>Our Plans</span>
                  <h2>Select Availability</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div className="availability-section">
                  <div className="availability-table">
                    <table className="table text-center">
                      <thead>
                        <tr>
                          <th scope="col">residence</th>
                          <th scope="col">bed/bath</th>
                          <th scope="col">SQ.FT</th>
                          <th scope="col">sale price</th>
                          <th scope="col">rent price</th>
                          <th scope="col">floor plan</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="name">RESIDENT TOWER</td>
                          <td>3/1</td>
                          <td>700</td>
                          <td className="price">₹66,800</td>
                          <td className="price">₹700/m</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="name">UNIQ VILLA</td>
                          <td>4/2</td>
                          <td>1200</td>
                          <td className="price">₹56,800</td>
                          <td className="price">-</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="name">LOCAL TOWER</td>
                          <td>4/1</td>
                          <td>120</td>
                          <td className="price">₹9,000</td>
                          <td className="price">-</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="name">RED CITY</td>
                          <td>6/2</td>
                          <td>8500</td>
                          <td className="price">₹9,09,800</td>
                          <td className="price">-</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="name">ZCUBE TOWER</td>
                          <td>5/2</td>
                          <td>1800</td>
                          <td className="price">-</td>
                          <td className="price">₹2,000/M</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="name">ALANI MANSION</td>
                          <td>6/2</td>
                          <td>2400</td>
                          <td className="price">₹20,000</td>
                          <td className="price">₹2,000/w</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="name">JACKSTOCK TOWER</td>
                          <td>3/1</td>
                          <td>1200</td>
                          <td className="price">-</td>
                          <td className="price">₹400/m</td>
                          <td>
                            <button className="btn border-0" onClick={() => openMedia("https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/floor-chart.jpg", "image")}>
                              view now
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Testimonials Section */}
        <section 
          id="testimonials" 
          className="testimonial-area gray-bg testimonial-p pt-115 pb-185 text-center pt-120 pb-120"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80)" }}
        >
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="section-title center-align mb-40">
                  <span>Experience With me</span>
                  <h2>Testimonials</h2>
                </div>
                <div className="testimonial-active">
                  <div className="single-testimonial">
                    <i className="fas fa-quote-left"></i>
                    <p>“{testimonials[currentTestimonial].quote}”</p>
                    <div className="testi-author text-center">
                      <img src={testimonials[currentTestimonial].avatar} alt={testimonials[currentTestimonial].author} />
                      <div className="ta-info">
                        <h6>{testimonials[currentTestimonial].author}</h6>
                        <span>{testimonials[currentTestimonial].role}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Custom dot triggers for testimonials slider */}
                <div className="slider-dots" style={{ position: "relative", bottom: "-30px" }}>
                  {testimonials.map((_, i) => (
                    <span 
                      key={i} 
                      className={`slider-dot ${currentTestimonial === i ? "active" : ""}`}
                      onClick={() => setCurrentTestimonial(i)}
                      style={{ background: currentTestimonial === i ? "#d29751" : "rgba(0,0,0,0.2)" }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Latest News Section */}
        <section id="blog" className="blog-area p-relative pt-120 pb-90">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div className="section-title text-center">
                  <span>New Every Day</span>
                  <h2>Latest News</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="single-post">
                  <div className="blog-thumb">
                    <Link to="/news">
                      <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80" alt="Blog post thumb" style={{ height: "230px", objectFit: "cover" }} />
                    </Link>
                  </div>
                  <div className="blog-content">
                    <div className="b-meta mb-2">
                      <ul>
                        <li>By admin .</li>
                        <li>5 Dec 2019 .</li>
                      </ul>
                    </div>
                    <h4><Link to="/news">Making Distribute Product Team Work More With Monday</Link></h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="single-post active">
                  <div className="blog-thumb">
                    <Link to="/news">
                      <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" alt="Blog post thumb" style={{ height: "230px", objectFit: "cover" }} />
                    </Link>
                  </div>
                  <div className="blog-content">
                    <div className="b-meta mb-2">
                      <ul>
                        <li>By admin .</li>
                        <li>5 Dec 2019 .</li>
                      </ul>
                    </div>
                    <h4><Link to="/news">Monthly Web Development Upto Cost Of JavaScript Ethics</Link></h4>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 mb-4">
                <div className="single-post">
                  <div className="blog-thumb">
                    <Link to="/news">
                      <img src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80" alt="Blog post thumb" style={{ height: "230px", objectFit: "cover" }} />
                    </Link>
                  </div>
                  <div className="blog-content">
                    <div className="b-meta mb-2">
                      <ul>
                        <li>By admin .</li>
                        <li>5 Dec 2019 .</li>
                      </ul>
                    </div>
                    <h4><Link to="/news">User Experience Psychology And Performance Smashing</Link></h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Contact Form & Info Section */}
        <section 
          id="contact" 
          className="contact-area contact-bg pt-120 pb-120 p-relative fix" 
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80)" }}
        >
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-7 col-lg-8">
                <div className="section-title text-center">
                  <span>Contact</span>
                  <h2>Get In Touch</h2>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4 mb-4 mb-lg-0">
                <div className="contact-info p-4" style={{ background: "#ffffff", borderRadius: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}>
                  <div className="single-cta d-flex align-items-center mb-4">
                    <div className="f-cta-icon mr-3" style={{ background: "#d29751", color: "#fff", width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <i className="far fa-map"></i>
                    </div>
                    <div>
                      <h5 style={{ margin: "0 0 5px", fontSize: "16px", fontWeight: "600" }}>Office Address</h5>
                      <p style={{ margin: "0", fontSize: "14px", color: "#666" }}>380 St Kilda Road, Melbourne VIC</p>
                    </div>
                  </div>
                  <div className="single-cta d-flex align-items-center mb-4">
                    <div className="f-cta-icon mr-3" style={{ background: "#d29751", color: "#fff", width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <i className="far fa-clock"></i>
                    </div>
                    <div>
                      <h5 style={{ margin: "0 0 5px", fontSize: "16px", fontWeight: "600" }}>Working Hours</h5>
                      <p style={{ margin: "0", fontSize: "14px", color: "#666" }}>Mon - Fri: 09:00 - 18:30</p>
                    </div>
                  </div>
                  <div className="single-cta d-flex align-items-center">
                    <div className="f-cta-icon mr-3" style={{ background: "#d29751", color: "#fff", width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <i className="far fa-envelope-open"></i>
                    </div>
                    <div>
                      <h5 style={{ margin: "0 0 5px", fontSize: "16px", fontWeight: "600" }}>Message Us</h5>
                      <p style={{ margin: "0", fontSize: "14px", color: "#666" }}><a href="mailto:support@example.com" style={{ color: "#d29751" }}>support@example.com</a></p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-8">
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="contact-field p-relative c-name mb-4">
                        <input 
                          type="text" 
                          placeholder="Your Name" 
                          value={contactForm.name} 
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} 
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="contact-field p-relative c-email mb-4">
                        <input 
                          type="email" 
                          placeholder="Your Email" 
                          value={contactForm.email} 
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} 
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="contact-field p-relative c-subject mb-4">
                        <input 
                          type="text" 
                          placeholder="Subject" 
                          value={contactForm.subject} 
                          onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })} 
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="contact-field p-relative c-message mb-4">
                        <textarea 
                          placeholder="Your Message" 
                          value={contactForm.message} 
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} 
                          required
                        ></textarea>
                      </div>
                      <button type="submit" className="btn border-0">Send Message</button>
                      {submitStatus && <p className="mt-3 font-weight-bold" style={{ color: "#d29751" }}>{submitStatus}</p>}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 13. Brand client logos */}
        <div className="brand-area pt-60 pb-60" style={{ backgroundColor: "#d29751" }}>
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-12 d-flex flex-wrap justify-content-center align-items-center">
                <div className="single-brand mx-4 my-2">
                  <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo1.png" alt="Client Logo" />
                </div>
                <div className="single-brand mx-4 my-2">
                  <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo2.png" alt="Client Logo" />
                </div>
                <div className="single-brand mx-4 my-2">
                  <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo3.png" alt="Client Logo" />
                </div>
                <div className="single-brand mx-4 my-2">
                  <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo4.png" alt="Client Logo" />
                </div>
                <div className="single-brand mx-4 my-2">
                  <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo5.png" alt="Client Logo" />
                </div>
                <div className="single-brand mx-4 my-2">
                  <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo6.png" alt="Client Logo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Lightbox for full screen display */}
      <Lightbox
        isOpen={lightbox.isOpen}
        onClose={closeMedia}
        mediaUrl={lightbox.mediaUrl}
        type={lightbox.type}
      />
    </>
  );
}

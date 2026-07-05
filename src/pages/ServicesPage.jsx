import React from "react";
import { Link } from "react-router-dom";

export default function ServicesPage() {
  const services = [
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
    <main>
      {/* Breadcrumb Area */}
      <section 
        className="breadcrumb-area d-flex align-items-center" 
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-10 col-md-12">
              <div className="breadcrumb-wrap text-left">
                <div className="breadcrumb-title mb-30">
                  <h2>Services</h2>
                  <p style={{ color: "#ffffff", fontSize: "16px", maxWidth: "600px", marginTop: "15px", lineHeight: "1.6", fontWeight: "400" }}>
                    Explore our comprehensive real estate services, from building design and structural planning to modern interior decoration and support.
                  </p>
                </div>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb pl-0">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Services</li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid (What We Do) */}
      <section id="services" className="services-area services-bg services-two pt-120 pb-90">
        <div className="container">             
          <div className="row">
            {services.map((srv, index) => (
              <div className="col-lg-4 col-md-6 mb-30" key={index}>
                <div className="s-single-services p-0" style={{ borderRadius: "8px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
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
                    <h5 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "15px", paddingRight: "35px" }}>{srv.title}</h5>
                    <p style={{ fontSize: "14px", color: "#666", lineHeight: "1.6", margin: "0" }}>{srv.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
    </main>
  );
}

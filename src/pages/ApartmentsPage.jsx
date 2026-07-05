import React, { useState } from "react";
import { Link } from "react-router-dom";
import Lightbox from "../components/Lightbox";

export default function ApartmentsPage() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    mediaUrl: ""
  });

  const apartments = [
    { title: "Luxury Apartment", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" },
    { title: "One Room Apartment", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" },
    { title: "Deluxe Apartment", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" },
    { title: "Exclusive Penthouse", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80" },
    { title: "Premium Loft Studio", img: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80" },
    { title: "Modern Duplex Suite", img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80" }
  ];

  const openLightbox = (url) => {
    setLightbox({ isOpen: true, mediaUrl: url });
  };

  return (
    <>
      <main>
        {/* Breadcrumb Area */}
        <section 
          className="breadcrumb-area d-flex align-items-center" 
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80)" }}
        >
          <div className="container">
            <div className="row">
              <div className="col-xl-8 col-lg-10 col-md-12">
                <div className="breadcrumb-wrap text-left">
                  <div className="breadcrumb-title mb-30">
                    <h2>Apartments</h2>
                    <p style={{ color: "#ffffff", fontSize: "16px", maxWidth: "600px", marginTop: "15px", lineHeight: "1.6", fontWeight: "400" }}>
                      Browse our premium selection of luxury loft studios, duplex penthouses, and modern apartments built with top-tier premium finishes and specifications.
                    </p>
                  </div>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb pl-0">
                      <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">Apartments</li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Apartments Grid Section */}
        <section id="services" className="services-area pt-120 pb-90">
          <div className="container">                    
            <div className="row">
              {apartments.map((apt, index) => (
                <div className="col-xl-4 col-lg-6 col-md-6 mb-30" key={index}>
                  <div className="single-services">
                    <div className="services-thumb cursor-pointer" onClick={() => openLightbox(apt.img)}>
                      <img src={apt.img} alt={apt.title} style={{ height: "250px", objectFit: "cover" }} />
                    </div>
                    <div className="services-content">                                   
                      <small>Explore Now</small>
                      <h4><Link to="/apartments">{apt.title}</Link></h4>                                   
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Lightbox
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox({ isOpen: false, mediaUrl: "" })}
        mediaUrl={lightbox.mediaUrl}
        type="image"
      />
    </>
  );
}

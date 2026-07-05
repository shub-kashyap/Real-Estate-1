import React, { useState } from "react";
import { Link } from "react-router-dom";
import Lightbox from "../components/Lightbox";

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("*");
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    mediaUrl: ""
  });

  const categories = [
    { label: "All", filter: "*" },
    { label: "Applications", filter: "applications" },
    { label: "Development", filter: "development" },
    { label: "Logo", filter: "logo" },
    { label: "Web Design", filter: "web-design" }
  ];

  const galleryItems = [
    {
      title: "Modern Villa Exterior",
      img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      tags: ["applications"]
    },
    {
      title: "Real Estate Blueprint & Model",
      img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      tags: ["applications", "development"]
    },
    {
      title: "Minimalist Kitchen Lounge",
      img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
      tags: ["web-design"]
    },
    {
      title: "Luxury Bathroom Suite",
      img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      tags: ["logo"]
    },
    {
      title: "Contemporary Facades Architecture",
      img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
      tags: ["development"]
    },
    {
      title: "Chic Penthouse Balcony View",
      img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
      tags: ["logo", "web-design"]
    }
  ];

  const filteredItems = activeFilter === "*" 
    ? galleryItems 
    : galleryItems.filter(item => item.tags.includes(activeFilter));

  const openLightbox = (url) => {
    setLightbox({ isOpen: true, mediaUrl: url });
  };

  return (
    <>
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
                    <h2>Gallery</h2>
                    <p style={{ color: "#ffffff", fontSize: "16px", maxWidth: "600px", marginTop: "15px", lineHeight: "1.6", fontWeight: "400" }}>
                      Take a visual tour of our state-of-the-art developments, exquisite premium interiors, luxury resident lounges, and modern facades.
                    </p>
                  </div>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb pl-0">
                      <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">Gallery</li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Area */}
        <section id="work" className="pt-120 pb-120">
          <div className="container">                  
            <div className="portfolio">
              {/* Category Filter buttons switcher */}
              <div className="my-masonry mb-30">
                <div className="button-group filter-button-group text-center">
                  {categories.map((cat, i) => (
                    <button 
                      key={i}
                      className={activeFilter === cat.filter ? "active" : ""}
                      onClick={() => setActiveFilter(cat.filter)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Masonry image grids */}
              <div className="grid">
                {filteredItems.map((item, index) => (
                  <div className="grid-item" key={index}>
                    <div className="gallery-link cursor-pointer" onClick={() => openLightbox(item.img)}>
                      <figure className="gallery-image">
                        <img src={item.img} alt={item.title} style={{ height: "300px", objectFit: "cover" }} />
                        <figcaption>{item.title}</figcaption>
                      </figure>
                    </div>
                  </div>
                ))}
              </div>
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

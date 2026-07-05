import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitStatus, setSubmitStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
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
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "RelxTower Website Inquiry",
          message: formData.message
        })
      });
      
      const result = await response.json();
      if (response.ok && result.success) {
        setSubmitStatus("Thank you! Your message has been sent successfully.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("Submission failed: " + (result.message || "Unknown error occurred."));
      }
    } catch (error) {
      setSubmitStatus("An error occurred: " + error.message);
    }
  };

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
                  <h2>Contact Us</h2>
                  <p style={{ color: "#ffffff", fontSize: "16px", maxWidth: "600px", marginTop: "15px", lineHeight: "1.6", fontWeight: "400" }}>
                    Get in touch with our expert sales and support teams to book a viewing, ask questions, or discuss your next property investment.
                  </p>
                </div>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb pl-0">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Contact Us</li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-area pt-120 pb-120 p-relative fix">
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
            {/* Info details */}
            <div className="col-lg-4 mb-5 mb-lg-0">
              <div className="contact-info">
                <div className="single-cta pb-30 mb-30">
                  <div className="f-cta-icon">
                    <i className="far fa-map"></i>
                  </div>
                  <div>
                    <h5>Office Address</h5>
                    <p>380 St Kilda Road, Melbourne <br /> VIC 3004, Australia</p>
                  </div>
                </div>
                <div className="single-cta pb-30 mb-30">
                  <div className="f-cta-icon">
                    <i className="far fa-clock"></i>
                  </div>
                  <div>
                    <h5>Working Hours</h5>
                    <p>Monday to Friday 09:00 to 18:30 and <br /> Saturday we work until 15:30</p>
                  </div>
                </div>
                <div className="single-cta pb-30 mb-30">
                  <div className="f-cta-icon">
                    <i className="far fa-envelope-open"></i>
                  </div>
                  <div>
                    <h5>Message Us</h5>
                    <p>We are always with you to solve your problem <br /> mail us : <a href="mailto:support@example.com">support@example.com</a></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Message form */}
            <div className="col-lg-8">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="contact-field p-relative c-name mb-40">
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="contact-field p-relative c-email mb-40">
                      <input 
                        type="email" 
                        placeholder="Your Email" 
                        value={formData.email} 
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="contact-field p-relative c-subject mb-40">
                      <input 
                        type="text" 
                        placeholder="Subject" 
                        value={formData.subject} 
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })} 
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="contact-field p-relative c-message mb-45">
                      <textarea 
                        placeholder="Write comment" 
                        value={formData.message} 
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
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

      {/* Brand logo slider banner */}
      <div className="brand-area pt-60 pb-60" style={{ backgroundColor: "#d29751" }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12 d-flex flex-wrap justify-content-center align-items-center">
              <div className="single-brand mx-4 my-2">
                <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo1.png" alt="Client logo" />
              </div>
              <div className="single-brand mx-4 my-2">
                <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo2.png" alt="Client logo" />
              </div>
              <div className="single-brand mx-4 my-2">
                <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo3.png" alt="Client logo" />
              </div>
              <div className="single-brand mx-4 my-2">
                <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo4.png" alt="Client logo" />
              </div>
              <div className="single-brand mx-4 my-2">
                <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo5.png" alt="Client logo" />
              </div>
              <div className="single-brand mx-4 my-2">
                <img src="https://shtheme.com/demosd/relxtower/wp-content/themes/relxtower/assets/img/brand/c-logo6.png" alt="Client logo" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

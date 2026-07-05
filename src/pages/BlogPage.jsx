import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Lightbox from "../components/Lightbox";

export default function BlogPage() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    mediaUrl: "",
    type: "image"
  });

  // Slider post state
  const [activeSlide, setActiveSlide] = useState(0);
  const slideImages = [
    "https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/inner_b2.jpg",
    "https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/inner_b1-1.jpg",
    "https://shtheme.com/uploads/2020/02/inner_b3.jpg" // Fallback to live domain if subfolder varies
  ];

  // Safely map slides
  const slideUrls = [
    "https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/inner_b2.jpg",
    "https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/inner_b1-1.jpg",
    "https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/inner_b3.jpg"
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideUrls.length);
    }, 4000);
    return () => clearInterval(slideInterval);
  }, []);

  const openMedia = (url, type) => {
    setLightbox({ isOpen: true, mediaUrl: url, type: type });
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
                    <h2>News</h2>
                    <p style={{ color: "#ffffff", fontSize: "16px", maxWidth: "600px", marginTop: "15px", lineHeight: "1.6", fontWeight: "400" }}>
                      Stay updated with the latest real estate trends, market insights, project developments, and expert advice from Relxtower.
                    </p>
                  </div>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb pl-0">
                      <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">News</li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inner Blog Listing and Sidebar */}
        <section className="inner-blog pt-120 pb-120">
          <div className="container">
            <div className="row">
              {/* Blog Posts Columns */}
              <div className="col-lg-8 mb-5 mb-lg-0">
                {/* Post 1: Standard Image Post */}
                <div className="bsingle__post mb-50">
                  <div className="bsingle__post-thumb">
                    <img src="https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/blog_img02.jpg" alt="Blog Image Post" />
                  </div>
                  <div className="bsingle__content">
                    <div className="meta-info">
                      <ul>
                        <li><i className="far fa-user"></i>By admin</li>
                        <li><i className="far fa-comments"></i>0 Comments</li>
                      </ul>
                    </div>
                    <h2><Link to="/blog">We denounce with of righteous one indignation and dislike men.</Link></h2>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo amet set for your cool 
                      happiness for lyour loyal city. Lorem ipsum dolor sit...
                    </p>
                    <div className="blog__btn">
                      <Link to="/blog" className="btn">Read More</Link>
                    </div>
                  </div>
                </div>

                {/* Post 2: Video Play Post */}
                <div className="bsingle__post mb-50">
                  <div className="bsingle__post-thumb video-p cursor-pointer" onClick={() => openMedia("https://www.youtube.com/watch?v=iWKu6WNFf9M", "video")}>
                    <img src="https://shtheme.com/demosd/relxtower/wp-content/uploads/2020/02/inner_b2.jpg" alt="Blog Video Post" />
                    <span className="video-i"><i className="fas fa-play"></i></span>
                  </div>
                  <div className="bsingle__content">
                    <div className="meta-info">
                      <ul>
                        <li><i className="far fa-user"></i>By admin</li>
                        <li><i className="far fa-comments"></i>0 Comments</li>
                      </ul>
                    </div>
                    <h2><Link to="/blog">On the other hand, we denounce with of righteous indignation and dislike men.</Link></h2>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo amet set for your cool 
                      happiness for lyour loyal city. Lorem ipsum dolor sit...
                    </p>
                    <div className="blog__btn">
                      <Link to="/blog" className="btn">Read More</Link>
                    </div>
                  </div>
                </div>

                {/* Post 3: Image Slider Post */}
                <div className="bsingle__post mb-50">
                  <div className="bsingle__post-thumb" style={{ position: "relative" }}>
                    <img 
                      src={slideUrls[activeSlide]} 
                      alt="Blog Slider Post" 
                      style={{ transition: "all 0.5s ease-in-out" }}
                    />
                    {/* Tiny slide dot overlays */}
                    <div className="slider-dots" style={{ position: "absolute", bottom: "15px" }}>
                      {slideUrls.map((_, i) => (
                        <span 
                          key={i} 
                          className={`slider-dot ${activeSlide === i ? "active" : ""}`}
                          onClick={() => setActiveSlide(i)}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="bsingle__content">
                    <div className="meta-info">
                      <ul>
                        <li><i className="far fa-user"></i>By admin</li>
                        <li><i className="far fa-comments"></i>0 Comments</li>
                      </ul>
                    </div>
                    <h2><Link to="/blog">There are many variations passages of like consectetur lorem ipsum available.</Link></h2>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo amet set for your cool 
                      happiness for lyour loyal city. Lorem ipsum dolor sit...
                    </p>
                    <div className="blog__btn">
                      <Link to="/blog" className="btn">Read More</Link>
                    </div>
                  </div>
                </div>

                {/* Pagination */}
                <div className="pagination-wrap mb-50">
                  <nav>
                    <ul className="pagination">
                      <li><span className="page-numbers current">1</span></li>
                      <li><Link className="page-numbers" to="/blog">2</Link></li>
                      <li><Link className="next page-numbers" to="/blog"><i className="fas fa-angle-double-right"></i></Link></li>
                    </ul>
                  </nav>
                </div>
              </div>

              {/* Sidebar Column */}
              <div className="col-lg-4">
                <aside>
                  {/* Widget 1: Search */}
                  <div className="widget mb-40">
                    <div className="widget-title text-center">
                      <h4>Search</h4>
                    </div>
                    <div className="slidebar__form">
                      <form onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Search your keyword..." />
                        <button type="submit"><i className="fas fa-search"></i></button>
                      </form>
                    </div>
                  </div>

                  {/* Widget 2: Instagram Grid */}
                  <div className="widget mb-40">
                    <div className="widget-title text-center">
                      <h4>Instagram</h4>
                    </div>
                    <ul className="widget-insta-post">
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_01.jpg" alt="Insta 1" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_02.jpg" alt="Insta 2" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_03.jpg" alt="Insta 3" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_04.jpg" alt="Insta 4" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_05.jpg" alt="Insta 5" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_06.jpg" alt="Insta 6" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_07.jpg" alt="Insta 7" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_08.jpg" alt="Insta 8" /></a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}><img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/insta_09.jpg" alt="Insta 9" /></a></li>
                    </ul>
                  </div>

                  {/* Widget 3: Follow Us */}
                  <div className="widget mb-40">
                    <div className="widget-title text-center">
                      <h4>Follow Us</h4>
                    </div>
                    <div className="widget-social text-center">
                      <a href="#"><i className="fab fa-twitter"></i></a>
                      <a href="#"><i className="fab fa-pinterest-p"></i></a>
                      <a href="#"><i className="fab fa-facebook-f"></i></a>
                      <a href="#"><i className="fab fa-instagram"></i></a>
                      <a href="#"><i className="fab fa-wordpress"></i></a>
                    </div>
                  </div>

                  {/* Widget 5: Recent Feeds posts */}
                  <div className="widget mb-40 recent-widget">
                    <div className="widget-title text-center">
                      <h3 className="widget-title">Feeds</h3>
                    </div>
                    <div className="widget__post">
                      <ul>
                        <li>
                          <div className="widget__post-thumb">
                            <img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/post_01.jpg" alt="Feed post" />
                          </div>
                          <div className="widget__post-content">
                            <h6><Link to="/blog">Alonso kelina falao asiano pero</Link></h6>
                            <span><i className="far fa-clock"></i>February 25, 2020</span>
                          </div>
                        </li>
                        <li>
                          <div className="widget__post-thumb">
                            <img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/post_02.jpg" alt="Feed post" />
                          </div>
                          <div className="widget__post-content">
                            <h6><Link to="/blog">It is a long established fact that a reader</Link></h6>
                            <span><i className="far fa-clock"></i>February 25, 2020</span>
                          </div>
                        </li>
                        <li>
                          <div className="widget__post-thumb">
                            <img src="https://shtheme.info/demosd/relxtower/wp-content/uploads/2020/02/post_03.jpg" alt="Feed post" />
                          </div>
                          <div className="widget__post-content">
                            <h6><Link to="/blog">Many desktop publish packages and web</Link></h6>
                            <span><i className="far fa-clock"></i>February 25, 2020</span>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Widget 6: Tags list Cloud */}
                  <div className="widget mb-40 widget_tag_cloud">
                    <h3 className="widget-title">Tags</h3>
                    <div className="tagcloud">
                      <Link to="/blog">Adventures</Link>
                      <Link to="/blog">Foods</Link>
                      <Link to="/blog">Lifestyle</Link>
                      <Link to="/blog">Musician</Link>
                      <Link to="/blog">Organic</Link>
                      <Link to="/blog">Photo</Link>
                      <Link to="/blog">Tasty</Link>
                      <Link to="/blog">Travel</Link>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Lightbox
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox({ isOpen: false, mediaUrl: "", type: "image" })}
        mediaUrl={lightbox.mediaUrl}
        type={lightbox.type}
      />
    </>
  );
}

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default function BlogLanderPage() {
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://host-dginfotech-back.onrender.com/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        setTimeout(() => {
          setPosts(data.reverse());
          setLoading(false);
        }, 2000);
      })
      .catch((err) => {
        console.error("Failed to fetch blogs:", err);
        setLoading(false);
      });
  }, []);

  const featuredPosts = posts.slice(0, 3);
  const olderPosts = posts
    .slice(3)
    .filter((post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const renderCardSkeleton = () => (
    <div className="col-md-4 mb-4" key={Math.random()}>
      <div className="card">
        <div className="card-img-top bg-light" style={{ height: "200px" }}>
          <div
            className="spinner-border text-secondary d-block m-auto mt-5"
            role="status"
          />
        </div>
        <div className="card-body">
          <div className="placeholder-glow">
            <span className="placeholder col-8 mb-2"></span>
            <span className="placeholder col-6"></span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <Navbar />
      <div
        className="page-title dark-background"
        data-aos="fade"
        style={{ backgroundImage: "url(assets/img/page-title-bg.webp)" }}
      >
        <div className="container position-relative">
          <h1>Our Blogs</h1>
          <p>
            Stay updated with the latest insights, trends, and tips in
            technology, digital marketing, and business growth. Our blog
            features expert articles, case studies, and resources to help you
            stay ahead in the digital world.
          </p>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li className="current">Blog</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Featured Posts */}
      <section>
        <div className="container">
          <div className="container section-title" data-aos="fade-up">
            <h2>Starter Section</h2>
            <p>
              Starter Section Title
              <br />
            </p>
          </div>
          <div className="row">
            {loading
              ? Array(3).fill(0).map(renderCardSkeleton)
              : featuredPosts.map((post) => (
                  <div key={post.id} className="col-md-4 mb-4">
                    <div className="card">
                      <img
                        src={post.imageUrl}
                        loading="lazy"
                        className="card-img-top"
                        alt={post.title}
                      />
                      <div className="card-body">
                        <Link
                          to={`/blogs/${post.slug}`}
                          className="stretched-link"
                        >
                          <h5 className="card-title">{post.title}</h5>
                        </Link>
                        <p className="card-text">{post.excerpt}</p>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* Older Posts with Search */}
      <section>
        <div className="container">
          <div className="container section-title" data-aos="fade-up">
            <h2>Starter Section</h2>
            <p>
              Starter Section Title
              <br />
            </p>
          </div>
          <input
            className="form-control mb-4"
            placeholder="Search posts by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="row">
            {loading
              ? Array(6).fill(0).map(renderCardSkeleton)
              : olderPosts.map((post) => (
                  <div key={post.id} className="col-md-4 mb-4">
                    <div className="card">
                      <img
                        src={post.imageUrl}
                        loading="lazy"
                        className="card-img-top"
                        alt={post.title}
                      />
                      <div className="card-body">
                        <Link
                          to={`/blogs/${post.slug}`}
                          className="stretched-link"
                        >
                          <h5 className="card-title">{post.title}</h5>
                        </Link>
                        <p className="card-text">{post.excerpt}</p>
                      </div>
                    </div>
                  </div>
                ))}
            {!loading && olderPosts.length === 0 && <p>No posts found.</p>}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

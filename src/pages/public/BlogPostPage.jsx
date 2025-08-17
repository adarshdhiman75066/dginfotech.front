import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://host-dginfotech-back.onrender.com/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        const foundPost = data.find((blog) => blog.slug === slug);
        setPost(foundPost || null);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching blogs:", error);
        setPost(null);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!post)
    return <div className="text-center py-5 text-danger">Post not found</div>;

  return (
    <div>
      <Navbar />

      {/* Banner */}
      <div
        className="page-title dark-background"
        style={{
          backgroundImage: "url('/assets/img/page-title-bg.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "80px 0",
          color: "#fff",
        }}
      >
        <div className="container position-relative text-center">
          <h1>{post.title}</h1>
          <p className="mb-0">{new Date(post.date).toLocaleDateString()}</p>

          <nav className="breadcrumbs">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/blogs">Blogs</a>
              </li>
              <li className="current">{post.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Blog content */}
      <section className="section py-5">
        <div className="container">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="img-fluid rounded mb-4"
            style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
          />

          <div className="blog-content" style={{ lineHeight: "1.8em" }}>
            {/* Use innerHTML ONLY IF post.content is trusted HTML */}
            <div
              dangerouslySetInnerHTML={{
                __html: post.content.replace(/\n/g, "<br />"),
              }}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

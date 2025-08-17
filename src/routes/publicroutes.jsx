// src/routes/PublicRoutes.js
import React, { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Lander from "../pages/public/lander";
import About from "../pages/public/about";
import Services from "../pages/public/services"; // This is your Services detail page
import ServicesLanding from "../pages/public/seriveslander"; // Assuming this is a list of services
import Portfolio from "../pages/public/portfolio";
import Products from "../pages/public/products";
import NotFound from "../pages/redirectional/404";
import Blog from "../pages/public/blog";
import BlogPostPage from "../pages/public/BlogPostPage";
import Contact from "../pages/public/contactus";
import TOS from "../pages/public/tos";
import PP from "../pages/public/pp";

// Component to handle scrolling to hash fragments
function ScrollToAnchor() {
  const location = useLocation();
  const lastHash = useRef('');

  useEffect(() => {
    // Check if there's a hash in the URL
    if (location.hash) {
      lastHash.current = location.hash.slice(1); // Remove the '#'
    }

    // If a hash exists and an element with that ID is found
    if (lastHash.current && document.getElementById(lastHash.current)) {
      // Use a small timeout to ensure the component has rendered
      // before attempting to scroll. This is crucial for cross-page navigation.
      setTimeout(() => {
        document.getElementById(lastHash.current)?.scrollIntoView({ behavior: 'smooth' });
        lastHash.current = ''; // Reset the hash to prevent re-scrolling on subsequent renders if not desired
      }, 100);
    }
  }, [location]); // Re-run this effect whenever the location changes

  return null; // This component doesn't render any visible UI
}

export default function PublicRoutes() {
  return (
    <Routes>
      {/* Place ScrollToAnchor here so it's active for all routes within PublicRoutes */}
      <Route path="/" element={<Lander />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<ServicesLanding />} />
      {/* For the services detail page, we wrap it to include ScrollToAnchor */}
      <Route path="/services/:name" element={<ServicesWrapper />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/products" element={<Products />} />
      <Route path="/blogs" element={<Blog />} />
       <Route path="/blogs/:slug" element={<BlogPostPage />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/tos" element={<TOS />} />
      <Route path="/pp" element={<PP />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// A wrapper component to include ScrollToAnchor specifically for service detail pages
// This ensures the scroll logic runs when navigating to a service detail page with a hash
function ServicesWrapper() {
  return (
    <>
      <ScrollToAnchor />
      <Services />
    </>
  );
}

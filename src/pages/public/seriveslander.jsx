import React, { Component } from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import Features from "../../components/features";

export default class seriveslander extends Component {
  render() {
    return (
      <div>
        <Navbar />

        <div
          className="page-title dark-background"
          data-aos="fade"
          style={{ backgroundImage: "url(assets/img/page-title-bg.webp)" }}
        >
          <div className="container position-relative">
            <h1>Our Services</h1>
            <p>
              Discover the wide range of digital solutions we offer — from web
              and mobile app development to digital marketing, graphic design,
              and IT support. Our goal is to deliver innovative, scalable, and
              results-driven services tailored to your business needs.
            </p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li className="current">Services</li>
              </ol>
            </nav>
          </div>
        </div>

        <Features />
        <Footer />
      </div>
    );
  }
}

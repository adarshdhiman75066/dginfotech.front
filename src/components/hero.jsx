import React, { Component } from "react";

export default class hero extends Component {
  render() {
    return (
      <div>
        <section
          id="hero"
          className="hero section dark-background position-relative"
        >
          {/* Background Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="position-absolute w-100 h-100 object-fit-cover"
            style={{ top: 0, left: 0, zIndex: 0 }}
          >
            <source src="/assets/video/your-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay Content */}
          <div
            className="container d-flex flex-column align-items-center position-relative text-center text-white"
            style={{ zIndex: 2 }}
          >
            <p data-aos="fade-up" data-aos-delay={200}>
              {/* We are a team of skilled professionals dedicated to building
              modern, lightning-fast web-solutions using the latest technologies.
              <br />
              Let’s bring your ideas to life and create something remarkable
              together.<br /> */}
              DGInfoTech – Your All-in-One Partner for Websites, Apps, Design,
              Marketing, Consulting & More – Fast, Creative, and Results-Driven.
              <br />
              <br />
              <br />
            </p>
            <br />
            <h2 data-aos="fade-up" data-aos-delay={100}>
              PLAN, LAUNCH & GROW — TOGETHER.
            </h2>

            <div
              className="d-flex mt-4 gap-3 flex-wrap justify-content-center"
              data-aos="fade-up"
              data-aos-delay={300}
            >
              <a href="#services-2" className="btn-get-started">
                Get Started
              </a>
            </div>
          </div>
          <style
            dangerouslySetInnerHTML={{
              __html:
                "\n    @media (max-width: 768px) {\n      #hero video {\n        display: none;\n      }\n      #hero {\n        background: url('assets/img/hero-bg.jpg') center center / cover no-repeat;\n      }\n    }\n  ",
            }}
          />
        </section>
      </div>
    );
  }
}

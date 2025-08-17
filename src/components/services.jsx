import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Services extends Component {
  render() {
    const services = [
      { id: 1, title: "Socio.ltd", img: "assets/img/services-1.png", link: "/portfolio" },
      { id: 2, title: "Krishna Global Visa", img: "assets/img/services-2.png", link: "/portfolio" },
      { id: 3, title: "Venus Digi", img: "assets/img/services-3.png", link: "/portfolio" },
    ];

    return (
      <section id="services" className="services section">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>Portfolio</h2>
          <p>Featured Projects</p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay={100}>
          <div className="row gy-4">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="col-xl-4 col-md-6"
                data-aos="zoom-in"
                data-aos-delay={200 + index * 100}
              >
                <div className="service-card text-center">
                  <Link to={service.link}>
                    <img
                      src={service.img}
                      className="img-fluid service-img"
                      alt={service.title}
                    />
                    <h3 className="service-title mt-3">{service.title}</h3>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-4">
            <Link to="/portfolio" className="btn btn-primary">
              View More
            </Link>
          </div>
        </div>
      </section>
    );
  }
}

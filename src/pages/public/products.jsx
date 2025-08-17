import React, { Component } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

const services = [
  {
    id: 1,
    title: "DealDepot",
    img: "assets/img/deal.png",
    link: "https://dealdepot-rr5z.onrender.com/",
  },
 
];

export default class about extends Component {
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
            <h1>Our Products</h1>
            <p>
              Explore our innovative range of digital products designed to
              simplify business operations, enhance productivity, and deliver
              seamless user experiences. From enterprise software solutions to
              ready-to-use web and mobile applications, our products are built
              with the latest technology to meet modern business needs.
            </p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li className="current">Products</li>
              </ol>
            </nav>
          </div>
        </div>

        <section id="services" className="services section">
          {/* Section Title */}
          <div className="container section-title" data-aos="fade-up">
            <h2>Products</h2>
            <p> Check out our products</p>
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
            
          </div>
        </section>

        <Footer />
      </div>
    );
  }
}

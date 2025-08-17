import React, { Component } from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import Isotope from "isotope-layout";
import imagesLoaded from "imagesloaded";

const portfolio = [
  {
    category: "filter-app",
    title: "Socio.ltd",
    description: "Sidital Marketing Agency",
    img: "assets/img/portfolio/app- (1).png",
    gallery: "portfolio-gallery-app",
    detailsLink: "portfolio-details.html",
  },
  {
    category: "filter-product",
    title: "DealDepot",
    description: "POS and Billing System",
    img: "assets/img/portfolio/product-1.png",
    gallery: "portfolio-gallery-product",
    detailsLink: "portfolio-details.html",
  },
  {
    category: "filter-branding",
    title: "Innoventure",
    description: "ED Cell of SJPP Damla",
    img: "assets/img/portfolio/branding-1.png",
    gallery: "portfolio-gallery-branding",
    detailsLink: "portfolio-details.html",
  },
  // {
  //   category: "filter-books",
  //   title: "Books 1",
  //   description: "Lorem ipsum, dolor sit amet consectetur",
  //   img: "assets/img/portfolio/books-1.png",
  //   gallery: "portfolio-gallery-book",
  //   detailsLink: "portfolio-details.html",
  // },
  {
    category: "filter-app",
    title: "Krishna Global Visa",
    description: "Visa and Immigration Services",
    img: "assets/img/portfolio/app- (2).png",
    gallery: "portfolio-gallery-app",
    detailsLink: "portfolio-details.html",
  },
  {
    category: "filter-product",
    title: "Trinetra",
    description: "Software based Project",
    img: "assets/img/portfolio/product-2.png",
    gallery: "portfolio-gallery-product",
    detailsLink: "portfolio-details.html",
  },
  // {
  //   category: "filter-branding",
  //   title: "Branding 2",
  //   description: "Lorem ipsum, dolor sit amet consectetur",
  //   img: "assets/img/portfolio/branding-2.png",
  //   gallery: "portfolio-gallery-branding",
  //   detailsLink: "portfolio-details.html",
  // },
  // {
  //   category: "filter-books",
  //   title: "Books 2",
  //   description: "Lorem ipsum, dolor sit amet consectetur",
  //   img: "assets/img/portfolio/books-2.png",
  //   gallery: "portfolio-gallery-book",
  //   detailsLink: "portfolio-details.html",
  // },
  {
    category: "filter-app",
    title: "Venus Digi",
    description: "Digital Marketing Agency",
    img: "assets/img/portfolio/app- (3).png",
    gallery: "portfolio-gallery-app",
    detailsLink: "portfolio-details.html",
  },
  // {
  //   category: "filter-product",
  //   title: "Product 3",
  //   description: "Lorem ipsum, dolor sit amet consectetur",
  //   img: "assets/img/portfolio/product-3.png",
  //   gallery: "portfolio-gallery-product",
  //   detailsLink: "portfolio-details.html",
  // },
  {
    category: "filter-branding",
    title: "Prem Cloth House",
    description: "Tradition Cloth Retailers",
    img: "assets/img/portfolio/branding-2.png",
    gallery: "portfolio-gallery-branding",
    detailsLink: "portfolio-details.html",
  },
  // {
  //   category: "filter-books",
  //   title: "Books 3",
  //   description: "Lorem ipsum, dolor sit amet consectetur",
  //   img: "assets/img/portfolio/books-3.png",
  //   gallery: "portfolio-gallery-book",
  //   detailsLink: "portfolio-details.html",
  // },
    {
    category: "filter-app",
    title: "Aman Kumar Portfolilo",
    description: "Professional Portfolio",
    img: "assets/img/portfolio/app- (4).png",
    gallery: "portfolio-gallery-app",
    detailsLink: "portfolio-details.html",
  },
];

export default class About extends Component {
  isotope = null;

  componentDidMount() {
    const grid = document.querySelector(".isotope-container");

    imagesLoaded(grid, () => {
      this.isotope = new Isotope(grid, {
        itemSelector: ".isotope-item",
        layoutMode: "masonry",
      });

      const filterButtons = document.querySelectorAll(".portfolio-filters li");
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const filterValue = btn.getAttribute("data-filter");
          this.isotope.arrange({ filter: filterValue });

          filterButtons.forEach((el) => el.classList.remove("filter-active"));
          btn.classList.add("filter-active");
        });
      });
    });
  }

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
            <h1>Our Portfolio</h1>
            <p>
              Take a look at some of the projects we’ve successfully delivered
              across different industries. Our portfolio showcases web
              applications, mobile apps, digital marketing campaigns, and custom
              software solutions that highlight our creativity, technical
              expertise, and commitment to client success.
            </p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li className="current">Portfolio</li>
              </ol>
            </nav>
          </div>
        </div>

        <section id="portfolio" className="portfolio section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Portfolio</h2>
            <p>CHECK OUR PORTFOLIO</p>
          </div>

          <div className="container">
            <div
              className="isotope-layout"
              data-default-filter="*"
              data-layout="masonry"
              data-sort="original-order"
            >
              <ul
                className="portfolio-filters isotope-filters"
                data-aos="fade-up"
                data-aos-delay={100}
              >
                <li data-filter="*" className="filter-active">
                  All
                </li>
                <li data-filter=".filter-app">App</li>
                <li data-filter=".filter-product">Product</li>
                <li data-filter=".filter-branding">Branding</li>
                
              </ul>

              <div
                className="row gy-4 isotope-container"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                {portfolio.map((item, idx) => (
                  <div
                    key={idx}
                    className={`col-lg-4 col-md-6 portfolio-item isotope-item ${item.category}`}
                  >
                    <div className="portfolio-content h-100">
                      <img
                        src={item.img}
                        className="img-fluid"
                        alt={item.title}
                      />
                      <div className="portfolio-info">
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>
                        <a
                          href={item.img}
                          title={item.title}
                          data-gallery={item.gallery}
                          className="glightbox preview-link"
                        >
                          <i className="bi bi-zoom-in" />
                        </a>
                      
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }
}

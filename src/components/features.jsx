// Features.js
import React from "react";
import "../App.css";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Features = () => {
  const featuredServices = [
    {
      icon: "bi-code-slash",
      title: "Web Design & Development",
      description:
        "Get custom, mobile-friendly websites designed by DGInfo.tech in Yamuna Nagar, Jagadhri, and Ambala. We build high-performance business websites that match your brand, load fast, and convert better. Ideal for startups, companies, and institutes.",
      linkadd: "web-dev",
      slug: "web-dev#enquiry",
    },
    {
      icon: "bi-window",
      title: "Software Development",
      description:
        "We develop custom web-based software for businesses in Karnal, Kurukshetra, Panchkula & beyond. Automate operations and grow smarter with tailored dashboards, CRMs, portals, or SaaS platforms — all under one roof at DGInfo.tech.",
      linkadd: "soft-dev",
      slug: "soft-dev#enquiry",
    },
    {
      icon: "bi-brush",
      title: "Graphic Design",
      description:
        "Creative branding starts here! From logos and brochures to social media creatives, we design eye-catching visuals for clients in Nilokheri, Mullana, and Haryana. Get noticed with DGInfo.tech’s premium design services.",
      linkadd: "graphic-design",
      slug: "graphic-design#enquiry",
    },
    {
      icon: "bi-journal-code",
      title: "Technical Projects",
      description:
        "Final year and academic project development for BCA, BSc, BTech, MCA, and other courses in Yamuna Nagar and nearby regions. Complete solutions with source code, reports, PPT, and viva preparation by DGInfo.tech.",
      linkadd: "college-projects",
      slug: "college-projects#enquiry",
    },

    {
      icon: "bi-megaphone",
      title: "Digital Outreach & Marketing",
      description:
        "Rank higher on Google and grow faster with our SEO, social media marketing, and digital outreach services. Trusted in Ambala, Kurukshetra, Panchkula, and more. Let DGInfo.tech take your brand viral.",
      linkadd: "digital-outreach",
      slug: "digital-outreach#enquiry",
    },
    {
      icon: "bi-server",
      title: "Web Domains & Hosting",
      description:
        "Need a secure domain or reliable hosting? DGInfo.tech offers domain registration, fast servers, and 99.9% uptime hosting in Haryana including Yamuna Nagar, Jagadhri, and Mullana. Start your online journey today!",
      linkadd: "domains-hosting",
      slug: "domains-hosting#enquiry",
    },
  ];

  return (
    <div>
      <section id="services-2" className="services-2 section light-background">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>Services</h2>
          <p>CHECK OUR SERVICES</p>
        </div>

        {/* Service Items */}
        <div className="container">
          <div className="row gy-4">
            {featuredServices.map((item, index) => (
              <div
                key={index}
                className="col-md-6"
                data-aos="fade-up"
                data-aos-delay={100 + index * 100}
              >
                <div className="service-item d-flex position-relative h-100">
                  <i className={`bi ${item.icon} icon flex-shrink-0`} />
                  <div>
                    <h4 className="title">{item.title}</h4>
                    <p className="description">{item.description}</p>
                    <div className="buttons mt-2 d-flex gap-2">
                      <Link to={`/services/${item.linkadd}`}>
                        <button className="btn-know btn-sm">Know More</button>
                      </Link>
                      <HashLink smooth to={`/services/${item.slug}`}>
                        <button className="btn-enquire btn-sm">Enquire</button>
                      </HashLink>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;

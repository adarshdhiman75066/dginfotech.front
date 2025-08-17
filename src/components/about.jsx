import React, { Component } from "react";

export default class about extends Component {
  render() {
    return (
      <div>
        <section id="about" className="about section">
          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay={100}>
                <h3>
                  Who We Are – Powering Digital Transformation Across Web, Apps,
                  Design & More
                </h3>

                <p>
                  At <strong>DGInfo.tech</strong>, head operated in{" "}
                  <strong>Yamuna Nagar, Haryana</strong>, we are a dedicated
                  team of expert <strong>web developers</strong>,{" "}
                  <strong>mobile app developers</strong>,{" "}
                  <strong>UI/UX designers</strong>,{" "}
                  <strong>digital marketers</strong>, and{" "}
                  <strong>IT consultants</strong>, delivering{" "}
                  <strong>powerful</strong> and{" "}
                  <strong>scalable digital solutions</strong> for businesses of
                  all sizes.
                </p>

                <p>
                  Our services include{" "}
                  <strong>high-performance website development</strong>,
                  <strong> feature-rich mobile app development</strong>,{" "}
                  <strong>results-driven SEO services</strong>,{" "}
                  <strong>creative graphic design</strong>,{" "}
                  <strong>multimedia editing</strong>,{" "}
                  <strong>ERP software solutions</strong>,{" "}
                  <strong>IT consulting</strong>, and{" "}
                  <strong>academic support</strong> for technical college
                  projects. Every solution we build is tailored to meet the{" "}
                  <strong>unique needs of your business</strong> — combining{" "}
                  <strong>functionality</strong>,<strong> speed</strong>, and{" "}
                  <strong>aesthetics</strong>.
                </p>

                <p>
                  We proudly serve clients across <strong>Haryana</strong> and
                  surrounding regions, offering <strong>reliable</strong>,{" "}
                  <strong>future-ready solutions</strong> trusted by
                  <strong> startups</strong>, <strong>small businesses</strong>,
                  and <strong>enterprises</strong>.
                </p>

                <p>
                  Backed by extensive experience in{" "}
                  <strong>modern web technologies</strong>,
                  <strong> cloud integration</strong>,{" "}
                  <strong>custom software development</strong>, and
                  <strong> data-driven digital strategies</strong>,{" "}
                  <strong>DGInfo.tech</strong> helps your brand
                  <strong> plan smart</strong>, <strong>launch fast</strong>,
                  and <strong>grow sustainably</strong> in today’s
                  <strong> competitive digital world</strong>. Choose{" "}
                  <strong>DGInfo.tech</strong> — where
                  <strong> technology meets creativity</strong> to power your{" "}
                  <strong>digital success</strong>.
                </p>
              </div>

              <div className="col-lg-6" data-aos="fade-up" data-aos-delay={250}>
                <div className="content ps-0 ps-lg-5">
                
                  <div className="position-relative mt-4">
                    <img
                      src="/assets/img/about.jpg"
                      className="img-fluid rounded-4 mb-4"
                      alt="About Us"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
}

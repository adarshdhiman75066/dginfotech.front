import React from "react";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import TimelineDot from "@mui/lab/TimelineDot";
import Typography from "@mui/material/Typography";

// --- ENHANCEMENT: Imported more relevant icons for the timeline ---


import Navbar from "../../components/navbar"; // Adjust path if needed
import Footer from "../../components/footer"; // Adjust path if needed

// --- ENHANCEMENT: Converted to a modern functional component ---
const About = () => {
  return (
    <div>
      <Navbar />

      {/* Title and Intro Section */}
      <div
        className="page-title dark-background"
        data-aos="fade"
        style={{ backgroundImage: "url(assets/img/page-title-bg.webp)" }}
      >
        <div className="container position-relative">
          <h1>About Us</h1>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li className="current">About Us</li>
            </ol>
          </nav>
        </div>
      </div>
      {/* End Title and Intro Section */}

      {/* Vision and Mission Section */}
      <section id="vision-mission" className="section text-center">
        <div className="container" data-aos="fade-up">
          <div className="container section-title" data-aos="fade-up">
            <h2>Our Purpose</h2>
            <p>
              Driving Business Growth with Web, App, Marketing & AI-Driven
              Intelligent Solutions
            </p>
          </div>
          <div className="row gy-4 align-items-center">
            <div className="col-lg-6">
              <h3 className="section-title">Our Vision</h3>
              <p>
                At <strong>DG Info.Tech</strong>, our vision is{" "}
                <em>
                  to lead digital transformation globally by delivering
                  AI-powered, web, mobile, and digital marketing solutions that
                  drive business growth. We strive to make advanced technology
                  and intelligent software accessible to businesses of all
                  sizes, helping organizations innovate faster, optimize
                  operations, enhance online presence, and achieve sustainable
                  success in today’s competitive digital world.
                </em>
              </p>
            </div>

            {/* Grey vertical divider */}
            <div className="col-lg-12 d-lg-none">
              <hr className="my-4" style={{ borderTop: "1px solid #ccc" }} />
            </div>
            <div className="d-none d-lg-block col-lg-1">
              <div
                className="vr mx-auto"
                style={{
                  height: "100%",
                  backgroundColor: "#ccc",
                  width: "1px",
                }}
              ></div>
            </div>

            <div className="col-lg-5">
              <h3 className="section-title">Our Mission</h3>
              <p>
                Our mission is to{" "}
                <em>
                  create user-centric, scalable, and innovative digital
                  solutions — including web development, mobile apps, AI-powered
                  software, and digital marketing services — that solve complex
                  business challenges and deliver measurable results. We are
                  dedicated to fostering innovation, building lasting client
                  partnerships, and empowering businesses worldwide to grow,
                  optimize operations, and succeed in the digital era.
                </em>
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* End Vision and Mission Section */}

      {/* Workology (Timeline) Section */}
      <section id="workology" className="section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Our Workology</h2>
          <p>Key Phases how we Convert your Dreams into Reality</p>
        </div>
        <div className="container" data-aos="fade-up">
          <p className="text-center mb-5">
            Our Workology represents the step-by-step journey where ideas are
            nurtured, structured, and transformed into impactful solutions. From
            understanding your vision to delivering results, each phase is
            carefully designed to turn your dreams into reality.
          </p>
          <Timeline position="alternate">
            {/* Phase 1: Planning */}
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                <b>Phase 1</b>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot color="primary">
                  <i className="fas fa-lightbulb"></i>
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span">
                  <b>Planning & Requirement Analysis</b>
                </Typography>
                <Typography>
                  Define project goals, identify requirements, and create a
                  product backlog that guides the development journey.
                </Typography>
              </TimelineContent>
            </TimelineItem>

            {/* Phase 2: Design */}
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                variant="body2"
                color="text.secondary"
              >
                <b>Phase 2</b>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot color="primary">
                  <i className="fas fa-pencil-ruler"></i>
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span">
                  <b>Design & Sprint Planning</b>
                </Typography>
                <Typography>
                  Break down backlog items into sprints, assign tasks, and
                  design workflows, ensuring clarity for each sprint cycle.
                </Typography>
              </TimelineContent>
            </TimelineItem>

            {/* Phase 3: Development */}
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                <b>Phase 3</b>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot color="secondary">
                  <i className="fas fa-code"></i>
                </TimelineDot>
                <TimelineConnector sx={{ bgcolor: "secondary.main" }} />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span">
                  <b>Development & Iteration</b>
                </Typography>
                <Typography>
                  Teams collaborate to develop working features in short cycles,
                  continuously integrating feedback for improvements.
                </Typography>
              </TimelineContent>
            </TimelineItem>

            {/* Phase 4: Testing */}
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                variant="body2"
                color="text.secondary"
              >
                <b>Phase 4</b>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector sx={{ bgcolor: "secondary.main" }} />
                <TimelineDot color="secondary" variant="outlined">
                  <i className="fas fa-vials"></i>
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span">
                  <b>Testing & Quality Assurance</b>
                </Typography>
                <Typography>
                  Each sprint undergoes rigorous testing to ensure quality,
                  usability, and performance before deployment.
                </Typography>
              </TimelineContent>
            </TimelineItem>

            {/* Phase 5: Deployment */}
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                variant="body2"
                color="text.secondary"
              >
                <b>Phase 5</b>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot color="success">
                  <i className="fas fa-rocket"></i>
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span">
                  <b>Deployment & Delivery</b>
                </Typography>
                <Typography>
                  Release the final product to production, ensuring seamless
                  integration with existing systems and environments.
                </Typography>
              </TimelineContent>
            </TimelineItem>

            {/* Phase 6: Review & Feedback */}
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                variant="body2"
                color="text.secondary"
              >
                <b>Phase 6</b>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot color="warning">
                  <i className="fas fa-sync-alt"></i>
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span">
                  <b>Review & Continuous Improvement</b>
                </Typography>
                <Typography>
                  Gather feedback, reflect on sprint outcomes, and refine
                  processes for future iterations to drive continuous growth.
                </Typography>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </div>
      </section>

      {/* End Workology (Timeline) Section */}

      {/* Tech Stack Section */}
      <section id="tech-stack" className="section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Tech Stack</h2>
          <p>The Technologies That Define Our Work</p>
        </div>
        <div className="container" data-aos="fade-up">
          <p className="text-center mb-5">
            We work with a modern and versatile tech stack that enables us to
            design, build, and deploy efficient, scalable, and user-friendly
            applications. From front-end interfaces to backend APIs and cloud
            deployments, we use the right tools to deliver impactful solutions.
          </p>
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6">
              <h4>Frontend</h4>
              <ul>
                <li>React.js</li>
                <li>JavaScript (ES6+)</li>
                <li>Bootstrap & AdminLTE</li>
                <li>Material UI / Tailwind CSS</li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h4>Backend</h4>
              <ul>
                <li>Python (FastAPI)</li>
                <li>Node.js</li>
                <li>Uvicorn Server</li>
                <li>RESTful APIs</li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h4>Databases</h4>
              <ul>
                <li>MySQL</li>
                <li>MongoDB</li>
                <li>Firebase (BaaS)</li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h4>Data & Analytics</h4>
              <ul>
                <li>Pandas</li>
                <li>Data Visualization</li>
                <li>Basic AI-ML Integration (API Based)</li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h4>Cloud & DevOps</h4>
              <ul>
                <li>Microsoft Azure</li>
                <li>Git & GitHub</li>
                <li>CI/CD Basics</li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h4>Collaboration & Tools</h4>
              <ul>
                <li>VS Code</li>
                <li>Postman</li>
                <li>Figma (UI/UX)</li>
                <li>Canva (Graphic Design)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* End Tech Stack Section */}

      {/* Teams and Roles Section */}
      <section id="team" className="team section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Team</h2>
          <p>Meet Our Leaders</p>
        </div>
        <div className="container" data-aos="fade-up">
          <p className="text-center mb-5">
            Our success is driven by a diverse team of passionate strategists,
            creators, and innovators. Meet the leaders guiding our vision.
          </p>
          <div className="row gy-5">
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-up"
              data-aos-delay={100}
            >
              <div className="member">
                <div className="pic">
                  <img
                    src="assets/img/team/team-1.jpg"
                    className="img-fluid"
                    alt="Jane Doe"
                  />
                </div>
                <div className="member-info">
                  <h4>Adarsh Dhiman</h4>
                  <span>Chief Executive Officer</span>
                  <div className="social">
                    <a href="https://x.com/adhiman75066">
                      <i className="bi bi-twitter-x" />
                    </a>
                    <a href="https://www.linkedin.com/in/adarsh-dhiman">
                      <i className="bi bi-linkedin" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* End Team Member */}
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-up"
              data-aos-delay={200}
            >
              <div className="member">
                <div className="pic">
                  <img
                    src="assets/img/team/team-2.jpg"
                    className="img-fluid"
                    alt="John Smith"
                  />
                </div>
                <div className="member-info">
                  <h4>Nandan Gulati</h4>
                  <span>Chief Marketing Officer</span>
                  <div className="social">
                    
                    <a href="https://www.instagram.com/nandan_gulati_36/">
                      <i className="bi bi-instagram" />
                    </a>
                    <a href="https://www.linkedin.com/in/nandan-gulati-837a1a302/">
                      <i className="bi bi-linkedin" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* End Team Member */}
            <div
              className="col-lg-4 col-md-6"
              data-aos="fade-up"
              data-aos-delay={300}
            >
              <div className="member">
                <div className="pic">
                  <img
                    src="assets/img/team/team-3.jpg"
                    className="img-fluid"
                    alt="Emily White"
                  />
                </div>
                <div className="member-info">
                  <h4>Vaibhav Saini</h4>
                  <span>Chief Technology Officer</span>
                 
                </div>
              </div>
            </div>
            {/* End Team Member */}
          </div>
        </div>
      </section>
      {/* End Teams and Roles Section */}

      {/* --- ENHANCEMENT: Added same background image from header --- */}
      <section
        id="call-to-action"
        className="section dark-background"
        style={{
          position: "relative",
          backgroundImage: "url(assets/img/page-title-bg.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#fff",
          overflow: "hidden",
        }}
      >
        {/* Dark overlay ONLY on background */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)", // You can adjust opacity here
            zIndex: 1,
            filter: "brightness(0.4)",
          }}
        />

        {/* Your actual content (above the overlay) */}
        <div
          className="container"
          data-aos="zoom-out"
          style={{ position: "relative", zIndex: 2 }}
        >
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h2 className="display-4 mb-4 text-white">
                Ready to Build the Future?
              </h2>
              <p className="lead mb-5 text-white-50">
                We're excited you're interested in <b>DG Info.Tech Solutions</b>
                ! Whether you're looking to{" "}
                <b>transform your business with AI</b>,{" "}
                <b>join our talented team</b>, or <b>partner with us</b>, we're
                here to help you achieve your goals.
              </p>
              <div className="d-flex justify-content-center flex-wrap gap-3">
                <a href="/services" className="btn btn-primary btn-lg">
                  Explore Our Services
                </a>
                {/* <a href="/careers" className="btn btn-outline-light btn-lg">
                  Join Our Team
                </a> */}
                <a href="/contact" className="btn btn-primary btn-lg">
                  Contact Us
                </a>
                <a
                  href="#faqs"
                  className="btn btn-outline-light btn-lg"
                >
                  FAQs
                </a>
              </div>
              <p className="mt-4 text-white-50">
                Let's connect and build something amazing together!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* End Call to Action Section */}

      {/* FAQs Section */}
      <section id="faqs" className="section">
        <div className="container section-title" data-aos="fade-up">
          <h2>FAQs</h2>
          <p>Frequently Asked Questions</p>
        </div>
        <div className="container" data-aos="fade-up">
          <p className="text-center mb-5">
            Have questions? We've got answers! Below are some of the most common
            inquiries we receive. If you don't find what you're looking for,
            feel free to reach out.
          </p>
          <div className="accordion accordion-flush" id="faqAccordion">
            {/* Q1 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="false"
                  aria-controls="collapseOne"
                >
                  <b>Q1: What services does DGInfo.Tech offer?</b>
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse"
                aria-labelledby="headingOne"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: We provide end-to-end digital solutions including{" "}
                  <b>
                    web design & development, mobile app development, custom
                    software, AI tools, graphic design, multimedia editing,
                    digital marketing, and domain & hosting services.
                  </b>
                </div>
              </div>
            </div>

            {/* Q2 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  <b>Q2: Who can benefit from DGInfo.Tech’s services?</b>
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: Our services are ideal for{" "}
                  <b>
                    startups, small businesses, enterprises, and educational
                    institutes
                  </b>{" "}
                  seeking innovative, scalable, and results-driven digital
                  solutions.
                </div>
              </div>
            </div>

            {/* Q3 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  <b>Q3: How can I request a quote or consultation?</b>
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: You can easily enquire online via our{" "}
                  <a href="/contact">website</a> or contact us directly through
                  phone or email. Our team will provide a customized proposal
                  tailored to your business needs.
                </div>
              </div>
            </div>

            {/* Q4 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFour">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour"
                >
                  <b>
                    Q4: What makes DGInfo.Tech different from other digital
                    solution providers?
                  </b>
                </button>
              </h2>
              <div
                id="collapseFour"
                className="accordion-collapse collapse"
                aria-labelledby="headingFour"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: We combine{" "}
                  <b>expertise in AI, web, mobile, and marketing solutions</b>{" "}
                  with a modern tech stack to deliver high-performance,
                  scalable, and user-centric products. Our focus is on
                  innovation, client satisfaction, and measurable results.
                </div>
              </div>
            </div>

            {/* Q5 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFive">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFive"
                  aria-expanded="false"
                  aria-controls="collapseFive"
                >
                  <b>
                    Q5: Do you provide ongoing support after project delivery?
                  </b>
                </button>
              </h2>
              <div
                id="collapseFive"
                className="accordion-collapse collapse"
                aria-labelledby="headingFive"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: Yes! DGInfo.Tech offers{" "}
                  <b>post-launch support, maintenance, and updates</b> to ensure
                  your website, software, or digital marketing campaigns
                  continue to perform at their best.
                </div>
              </div>
            </div>

            {/* Q6 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingSix">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSix"
                  aria-expanded="false"
                  aria-controls="collapseSix"
                >
                  <b>
                    Q6: Can you handle projects for businesses outside my city
                    or country?
                  </b>
                </button>
              </h2>
              <div
                id="collapseSix"
                className="accordion-collapse collapse"
                aria-labelledby="headingSix"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: Absolutely! We provide <b>digital solutions globally</b>,
                  delivering remote web development, software, AI, and marketing
                  services to clients around the world.
                </div>
              </div>
            </div>

            {/* Q7 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingSeven">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSeven"
                  aria-expanded="false"
                  aria-controls="collapseSeven"
                >
                  <b>Q7: How long does it take to complete a project?</b>
                </button>
              </h2>
              <div
                id="collapseSeven"
                className="accordion-collapse collapse"
                aria-labelledby="headingSeven"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  A: Project timelines vary depending on complexity and scope.
                  After discussing your requirements, we provide a detailed
                  timeline for websites, software, mobile apps, or marketing
                  campaigns.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* End FAQs Section */}

      <Footer />
    </div>
  );
};

export default About;

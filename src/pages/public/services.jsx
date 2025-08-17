import React, { useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

const servicesData = {
  "web-dev": {
    title: "Web Design & Development",
    image: "/assets/img/services/web-dev.jpg",
    short: "Creative, responsive, and modern websites.",
    long: "At DGInfo.tech, we specialize in creating professional, high-performance, and mobile-responsive websites that not only look stunning but also deliver seamless user experiences. Whether you're a startup, business, or institution, we develop custom website solutions aligned with your vision and business objectives.",
    long2:
      "We offer a wide range of web development services including business websites, portfolio websites, e-commerce websites (online stores), custom web applications, blogs, news portals, personal websites, academic project websites, landing pages, event sites, and more. Our websites are SEO-optimized and user-friendly, designed to rank higher on Google and deliver real results. They are fully responsive across desktop, tablet, and mobile devices, optimized for search engines, fast-loading, secure, and performance-driven. Every website we build is crafted to engage users and convert visitors into loyal customers.",
  },
  "soft-dev": {
    title: "Software Development - Web Applications",
    image: "/assets/img/services/software-dev.jpg",
    short: "Customized web software to streamline your operations.",
    long: "At DGInfo.tech, we provide professional software development services for businesses, startups, and institutions across India and beyond. Whether you're looking to automate workflows, manage data, or scale operations, we build custom, scalable, and secure software solutions tailored to your unique needs.",
    long2:
      "We develop custom business software solutions tailored to your needs, including inventory and billing management systems, CRM and ERP platforms, academic and educational software, utility and productivity tools, secure data management systems, and a wide range of other customized applications. Businesses choose DGInfo.tech because we deliver software specifically designed for their goals and industry. Our solutions feature user-friendly and intuitive UI/UX, are fully tested for security, speed, and performance, and support digital transformation and business growth. We also offer web-based solutions with SEO-optimized dashboards when needed.",
  },
  "graphic-design": {
    title: "Graphic Design",
    image: "/assets/img/services/graphic-design.jpg",
    short: "Designs that visually captivate and communicate.",
    long: "At DGInfo.tech, we provide top-notch graphic design services in India for businesses, startups, institutions, and individuals. Whether you're in Haryana, Delhi NCR, Mumbai, or anywhere across the globe, our talented design team crafts creative visuals that truly represent your brand and leave a powerful impression. From stunning logo designs and full brand identity creation to impactful marketing materials like brochures, flyers, and posters, we handle it all. Need scroll-stopping social media graphics for Instagram, Facebook, or LinkedIn? Or looking for eye-catching product packaging, corporate presentations, or visuals for student projects? We tailor each design to meet your unique goals.",
    long2:
      "What makes us stand out is our focus on delivering visually appealing and business-oriented designs. Each project is carefully optimized for digital platforms, print media, and online branding, ensuring your visual content looks perfect everywhere. Whether you're a growing startup, an established company, or an educational institute, our creative solutions boost brand visibility, increase engagement, and elevate your professional image. If you're searching for graphic designers in Haryana, branding experts near you, or trusted graphic design services in India, DGInfo.tech is your go-to creative partner for all things visual.",
  },
  multimedia: {
    title: "Multimedia Editing",
    image: "/assets/img/services/multimedia.jpg",
    short: "Professional video and audio editing services.",
    long: "At DGInfo.tech, we offer high-quality multimedia editing services designed to bring your ideas and brand stories to life. From promotional content and corporate presentations to YouTube videos, social media reels, and advertisements, our editing team ensures your content is impactful, professional, and visually engaging. We combine creativity with technical precision to deliver content that resonates with your audience and enhances your brand presence online.",
    long2:
      "Our multimedia editing services cover video editing, audio enhancement, color correction, motion graphics, special effects, and complete post-production. We work with businesses, influencers, startups, and educational institutions to deliver polished multimedia that reflects their identity. Using industry-standard tools like Adobe Premiere Pro, After Effects, and Audition, we guarantee top-notch quality, fast turnaround times, and content optimized for platforms like YouTube, Instagram, Facebook, and LinkedIn. Whether you’re producing ads, tutorials, or entertainment content, DGInfo.tech ensures every project is brand-consistent, engaging, and ready to impress.",
  },
  "digital-outreach": {
    title: "Digital Outreach & Marketing",
    image: "/assets/img/services/marketing.jpeg",
    short: "SEO, SMM, and digital strategies that drive traffic.",
    long: "At DGInfo.tech, we help businesses, startups, and professionals build strong online visibility and customer engagement through complete digital marketing solutions. Our expertise includes search engine optimization (SEO), social media management, content marketing, and paid campaigns, all tailored to maximize your reach and results. Whether your goal is brand awareness, lead generation, or sales, we craft marketing strategies that truly work for your industry and audience.",
    long2:
      "Our digital outreach services include SEO (on-page and off-page), Google Ads, Facebook and Instagram ad campaigns, influencer collaborations, LinkedIn promotions, and email marketing. We create engaging content, manage analytics-driven campaigns, and position your brand to outperform competitors. With DGInfo.tech, you get measurable results like improved search engine rankings, higher web traffic, and greater conversions. Whether you're targeting a local audience in Haryana or building a global digital footprint, our marketing expertise ensures your message reaches the right people at the right time.",
  },
  "domains-hosting": {
    title: "Web Domains & Hosting",
    image: "/assets/img/services/domains.jpeg",
    short: "Fast and secure domain and hosting solutions.",
    long: "At DGInfo.tech, we provide reliable domain registration and hosting solutions to establish and maintain your online presence with ease. Whether you’re launching your first website, upgrading to a professional business domain, or setting up enterprise-grade hosting, we ensure your site is powered by speed, security, and stability. Our services are tailored for businesses, startups, and individuals seeking dependable and cost-effective online infrastructure.",
    long2:
      "Our offerings include domain name search and registration, SSL certificates, shared hosting, VPS, dedicated servers, and cloud hosting solutions. All hosting plans are optimized for high uptime, faster load speeds, and robust security. We also provide professional email hosting, daily backups, and 24/7 technical support to keep your site secure and accessible. With DGInfo.tech, you get future-ready hosting solutions that scale as your business grows, giving your customers the seamless browsing experience they expect.",
  },
  "it-consulting": {
    title: "IT Consulting",
    image: "/assets/img/services/it-consulting.jpg",
    short: "Expert guidance for your digital goals.",
    long: "DGInfo.tech provides IT consulting services to help businesses, organizations, and institutions make smarter decisions about technology adoption and digital transformation. From planning new infrastructure to upgrading existing systems, our consultants ensure your technology investments align with your business objectives. We provide clarity, strategy, and cost-effective guidance so you can maximize the value of your IT ecosystem.",
    long2:
      "Our consulting covers cloud migration, cybersecurity planning, infrastructure design, workflow automation, software selection, and digital strategy. We analyze your existing systems, identify bottlenecks, and recommend the right tools to enhance productivity while minimizing risks. With DGInfo.tech as your IT consulting partner, you gain a clear roadmap for digital growth, ensuring scalability, efficiency, and long-term sustainability for your organization.",
  },
  erp: {
    title: "ERP Solutions",
    image: "/assets/img/services/erp.jpg",
    short: "Enterprise systems to streamline your business.",
    long: "At DGInfo.tech, we design and implement powerful ERP (Enterprise Resource Planning) solutions that unify your operations under one efficient system. Our ERP services help businesses manage critical functions like inventory, accounting, HR, sales, and supply chain in a centralized platform, reducing manual effort and increasing accuracy. We focus on building ERP systems that improve workflows, enhance collaboration, and empower smarter decision-making.",
    long2:
      "Our ERP solutions are industry-specific and fully customizable, whether you operate in retail, manufacturing, education, or services. Features include real-time dashboards, role-based access, reporting modules, and seamless integration with existing tools. As your business scales, our ERP grows with you, ensuring that you remain competitive in a fast-changing market. With DGInfo.tech, enterprises achieve cost savings, efficiency, and a stronger foundation for sustainable growth.",
  },
  "custom-dev": {
    title: "Custom Development",
    image: "/assets/img/services/custom.jpeg",
    short: "Built-for-purpose software for your ideas.",
    long: "DGInfo.tech provides specialized custom development services for businesses and individuals with unique requirements. If your workflows don’t fit into pre-built software, we design and develop tailored solutions that perfectly align with your processes and goals. From simple automation tools to advanced enterprise-grade platforms, our custom development services ensure you get exactly what you need.",
    long2:
      "We build custom dashboards, mobile apps, APIs, portals, and enterprise applications with scalability and security at their core. Our solutions are designed for seamless integration with your current infrastructure and built with future-proof architectures to adapt as your business evolves. Whether you need a proof of concept, an MVP, or a fully deployed system, DGInfo.tech transforms your ideas into reliable digital solutions with measurable business impact.",
  },
  cms: {
    title: "CMS - WordPress & Joomla",
    image: "/assets/img/services/cms.png",
    short: "Powerful websites using popular CMS platforms.",
    long: "At DGInfo.tech, we specialize in building and customizing websites using powerful CMS platforms like WordPress and Joomla. These platforms allow businesses, bloggers, and enterprises to manage content effortlessly while enjoying the benefits of a modern, scalable, and professional website. Whether you need a blog, an e-commerce store, or a full business portal, we deliver CMS-based solutions that are easy to use and maintain.",
    long2:
      "Our CMS services include theme design and customization, plugin/module development, SEO optimization, and performance tuning. We also provide advanced CMS security, backup setups, and multi-language support for businesses with global needs. With DGInfo.tech, you get a content management system that is visually appealing, lightning fast, and optimized for search engines, ensuring your site performs at its best while giving you full control over updates and content.",
  },
  "software-trade": {
    title: "Software Trading & Reselling",
    image: "/assets/img/services/software-trade.jpg",
    short: "Licenses, subscriptions, and tech bundles.",
    long: "DGInfo.tech provides genuine software trading and reselling services, offering authentic licenses and subscriptions for businesses, institutions, and individuals. We understand the importance of having legally compliant, fully activated software that keeps your work secure and productive. From everyday productivity tools to advanced professional software, we ensure you get the right package for your needs.",
    long2:
      "Our catalog includes Microsoft Office, Adobe Creative Cloud, antivirus solutions, design and development software, SaaS subscriptions, and specialized enterprise tools. By partnering with trusted software vendors, we offer cost-effective pricing, seamless installation support, and official updates. With DGInfo.tech, you don’t have to worry about pirated or unreliable software — our trading services guarantee security, compliance, and smooth operations for all your digital requirements.",
  },
  "college-projects": {
    title: "Technical Projects",
    image: "/assets/img/services/college.jpeg",
    short: "Academic projects with full documentation.",
    long: "At DGInfo.tech, we assist students pursuing degrees like BCA, BSc, BCom, BTech, MCA, and others with their final-year and academic projects. We recognize that projects are not just about grades, but also about showcasing technical knowledge and preparing for professional careers. That’s why we deliver innovative, practical, and high-quality projects across a wide range of domains, complete with documentation and guidance.",
    long2:
      "Our services include project design, development, source code delivery, reports, documentation, PPT presentations, and viva preparation. We specialize in areas like web development, artificial intelligence, machine learning, IoT, mobile app development, and data science. With DGInfo.tech, students gain not just a project, but also practical exposure to real-world technologies, confidence for viva sessions, and a strong academic portfolio that enhances career opportunities.",
  },
};


export default function Services() {
  const { name } = useParams();
  const data = servicesData[name];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: data?.title || "",
    budget: "",
    timeline: "",
    idea: "",
    description: "",
    reference: "",
    consent: false,
  });

  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.consent) {
      setStatus({
        type: "error",
        message: "You must accept the consent checkbox.",
      });
      return;
    }

    try {
      const response = await fetch("https://host-dginfotech-back.onrender.com/api/addenquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to submit enquiry.");
      }

      setStatus({
        type: "success",
        message: "Thank you! Your enquiry has been submitted.",
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        service: data?.title || "",
        budget: "",
        timeline: "",
        idea: "",
        description: "",
        reference: "",
        consent: false,
      });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  };

  if (!data) {
    return (
      <>
        <Navbar />
        <main className="main">
          <div
            className="page-title dark-background"
            style={{ backgroundImage: "url(/assets/img/page-title-bg.webp)" }}
          >
            <div className="container position-relative">
              <h1>Service Not Found</h1>
              <nav className="breadcrumbs">
                <ol>
                  <li>
                    <NavLink to="/">Home</NavLink>
                  </li>
                  <li>
                    <NavLink to="/services">Services</NavLink>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <div>
      <Navbar />
      <main className="main">
        <div
          className="page-title dark-background"
          style={{ backgroundImage: "url(/assets/img/page-title-bg.webp)" }}
        >
          <div className="container position-relative">
            <h1>{data.title}</h1>
            <p>{data.short}</p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/services">Services</NavLink>
                </li>
                <li className="current">{data.title}</li>
              </ol>
            </nav>
          </div>
        </div>

        <section id="service-details" className="service-details section">
          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-4">
                <div className="services-list">
                  {Object.entries(servicesData).map(([key, s]) => (
                    <NavLink key={key} to={`/services/${key}`}>
                      {s.title}
                    </NavLink>
                  ))}
                </div>

                <h4>Need a different service?</h4>
                <p>
                  Click on any of the services listed to explore our complete
                  offerings in detail.
                </p>
              </div>

              <div className="col-lg-8">
                <img
                  src={data.image}
                  alt={data.title}
                  className="img-fluid services-img"
                />
                <h3>{data.title}</h3>
                <p>{data.long}</p>
                <ul>
                  <li>
                    <i className="bi bi-check-circle" /> Custom strategy
                    tailored to your needs
                  </li>
                  <li>
                    <i className="bi bi-check-circle" /> Experienced
                    professionals in every service
                  </li>
                  <li>
                    <i className="bi bi-check-circle" /> Support that stays with
                    you
                  </li>
                </ul>
                <p>{data.long2}</p>

                {/* Enquiry Form */}
                <div id="enquiry">
                  <section>
                    <div className="mt-5">
                      <h4>Enquire Now</h4>
                      {status.message && (
                        <div
                          className={`alert ${
                            status.type === "success"
                              ? "alert-success"
                              : "alert-danger"
                          }`}
                        >
                          {status.message}
                        </div>
                      )}
                      <form onSubmit={handleSubmit} className="row gy-3">
                        <div className="col-md-6">
                          <input
                            type="text"
                            name="name"
                            className="form-control"
                            placeholder="Your Name"
                            required
                            value={form.name}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-md-6">
                          <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Your Email"
                            required
                            value={form.email}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-md-6">
                          <input
                            type="tel"
                            name="phone"
                            className="form-control"
                            placeholder="Phone Number"
                            value={form.phone}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-md-6">
                          <select
                            name="service"
                            className="form-select"
                            value={form.service}
                            onChange={handleChange}
                          >
                            <option value="">Select Service</option>
                            {Object.values(servicesData).map((s) => (
                              <option key={s.title} value={s.title}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-md-6">
                          <select
                            name="budget"
                            className="form-select"
                            required
                            value={form.budget}
                            onChange={handleChange}
                          >
                            <option value="">Estimated Budget</option>
                            <option>Below ₹3,000</option>
                            <option>₹3,000 – ₹5,000</option>
                            <option>₹5,000 – ₹10,000</option>
                            <option>₹10,000 – ₹25,000</option>
                            <option>₹25,000 – ₹50,000</option>
                            <option>₹50,000 and above</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <select
                            name="timeline"
                            className="form-select"
                            required
                            value={form.timeline}
                            onChange={handleChange}
                          >
                            <option value="">Expected Timeline</option>
                            <option>Urgent (within 1 month)</option>
                            <option>1 – 3 months</option>
                            <option>3 – 6 months</option>
                            <option>No specific time limit</option>
                          </select>
                        </div>
                        <div className="col-md-12">
                          <input
                            type="text"
                            name="idea"
                            className="form-control"
                            placeholder="Idea Title"
                            required
                            value={form.idea}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-md-12">
                          <textarea
                            name="description"
                            rows="5"
                            className="form-control"
                            placeholder="Describe your project"
                            required
                            value={form.description}
                            onChange={handleChange}
                          ></textarea>
                        </div>
                        <div className="col-md-12">
                          <input
                            type="url"
                            name="reference"
                            className="form-control"
                            placeholder="Reference Link (if any)"
                            value={form.reference}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="col-12">
                          <div className="form-check">
                            <input
                              type="checkbox"
                              name="consent"
                              className="form-check-input"
                              checked={form.consent}
                              onChange={handleChange}
                              required
                            />
                            <label className="form-check-label">
                              I agree to be contacted regarding my enquiry
                            </label>
                          </div>
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn btn-primary">
                            Submit Enquiry
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() =>
                              setForm({
                                name: "",
                                email: "",
                                phone: "",
                                service: data?.title || "",
                                budget: "",
                                timeline: "",
                                idea: "",
                                description: "",
                                reference: "",
                                consent: false,
                              })
                            }
                          >
                            Reset
                          </button>
                        </div>
                      </form>
                    </div>
                  </section>
                </div>
                {/* End Form */}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import React, { Component } from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default class Contact extends Component {
  handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      const response = await fetch(
        "https://host-dginfotech-back.onrender.com/api/addquickcontact",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        alert("Your message has been sent. Thank you!");
        e.target.reset();
      } else {
        alert("Message not sent. Please try again!");
      }
    } catch (error) {
      alert("Error connecting to server!");
    }
  };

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
            <h1>Contact Us</h1>
            <p>
              We’d love to hear from you! Whether you have questions about our
              services, need technical support, or want to discuss a new
              project, our team is ready to help. Reach out to us anytime and
              we’ll get back to you as soon as possible.
            </p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li className="current">Contact</li>
              </ol>
            </nav>
          </div>
        </div>
        {/* End Page Title */}

        <section id="contact" className="contact section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Contact</h2>
            <p>Get in touch with us</p>
          </div>
          <div className="container" data-aos="fade-up" data-aos-delay={100}>
            <div className="row gy-4">
              {/* Left column with info */}
              <div className="col-lg-6 ">
                <div className="row gy-4">
                  <div className="col-lg-12">
                    <div
                      className="info-item d-flex flex-column justify-content-center align-items-center"
                      data-aos="fade-up"
                      data-aos-delay={200}
                    >
                      <i className="bi bi-geo-alt" />
                      <h3>Address</h3>
                      <p>#571, Model Colony, Yamunanagar HR 135001</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div
                      className="info-item d-flex flex-column justify-content-center align-items-center"
                      data-aos="fade-up"
                      data-aos-delay={300}
                    >
                      <i className="bi bi-telephone" />
                      <h3>Call Us</h3>
                      <p>+91 98171-26375</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div
                      className="info-item d-flex flex-column justify-content-center align-items-center"
                      data-aos="fade-up"
                      data-aos-delay={400}
                    >
                      <i className="bi bi-envelope" />
                      <h3>Email Us</h3>
                      <p>reachus@dginfo.tech</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Info Section */}

              {/* Contact Form */}
              <div className="col-lg-6">
                <form
                  id="contactForm"
                  className="php-email-form shadow p-4 rounded bg-white"
                  data-aos="fade-up"
                  data-aos-delay={500}
                  onSubmit={this.handleSubmit} // ✅ Added submit handler
                >
                  <div className="row gy-4">
                    {/* Name */}
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label fw-semibold">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        className="form-control"
                        placeholder="Your Name"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label fw-semibold">
                        Phone Number <span className="text-danger">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        className="form-control"
                        placeholder="Your Phone"
                        required
                        maxLength={10}
                        pattern="[0-9]{10}"
                      />
                      <small className="text-muted">
                        Enter a 10-digit mobile number
                      </small>
                    </div>

                    {/* Subject */}
                    <div className="col-md-12">
                      <label
                        htmlFor="subject"
                        className="form-label fw-semibold"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        id="subject"
                        className="form-control"
                        placeholder="e.g. Project Inquiry"
                      />
                    </div>

                    {/* Message */}
                    <div className="col-md-12">
                      <label
                        htmlFor="message"
                        className="form-label fw-semibold"
                      >
                        Message
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        className="form-control"
                        rows={5}
                        placeholder="Write your message here..."
                        required
                      />
                    </div>

                    {/* Submit */}
                    <div className="col-md-12 text-center">
                      <button
                        type="submit"
                        className="btn btn-primary px-5 mt-3 rounded-pill"
                      >
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
              {/* End Contact Form */}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }
}

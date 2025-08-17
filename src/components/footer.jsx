import React, { Component } from "react";

export default class Footer extends Component {
  handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      phone: e.target.phone.value,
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
        document.querySelector(".sent-message").style.display = "block";
        document.querySelector(".error-message").style.display = "none";
        e.target.reset();
      } else {
        document.querySelector(".error-message").innerText =
          "Message not sent. Please try again!";
        document.querySelector(".error-message").style.display = "block";
      }
    } catch (error) {
      document.querySelector(".error-message").innerText =
        "Error connecting to server!";
      document.querySelector(".error-message").style.display = "block";
    }
  };

  render() {
    return (
      <div>
        <footer id="footer" className="footer dark-background">
          <div className="container footer-top">
            <div className="row gy-4">
              <div className="col-lg-4 col-md-6 footer-about">
                <a href="/" className="logo d-flex align-items-center">
                  <span className="sitename">DGInfoTech</span>
                </a>
                <div className="footer-contact pt-3">
                  <p>/571, Model Colony,</p>
                  <p>Yamuna Nagar, HR 135001</p>
                  <p className="mt-3">
                    <strong>Phone:</strong> <span>+91 98171-26375</span>
                  </p>
                  <p>
                    <strong>Email:</strong> <span>reachus@dginfo.tech</span>
                  </p>
                </div>
                <div className="social-links d-flex mt-4">
                  <a href="/">
                    <i className="bi bi-twitter-x" />
                  </a>
                  <a href="https://wa.me/+919817126375">
                    <i className="bi bi-whatsapp" />
                  </a>
                  <a href="/">
                    <i className="bi bi-instagram" />
                  </a>
                  <a href="/">
                    <i className="bi bi-linkedin" />
                  </a>
                </div>
              </div>

              <div className="col-lg-2 col-md-3 footer-links">
                <h4>Useful Links</h4>
                <ul>
                  <li>
                    <i className="bi bi-chevron-right" /> <a href="/">Home</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/about">About us</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/services">Services</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/tos">Terms of service</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/pp">Privacy policy</a>
                  </li>
                </ul>
              </div>

              <div className="col-lg-2 col-md-3 footer-links">
                <h4>Our Services</h4>
                <ul>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/services/web-dev">Web Development</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/services/soft-dev">Software Development</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/services/college-projects">Technical Projects</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/services/digital-outreach">Marketing</a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" />{" "}
                    <a href="/services/graphic-design">Graphic Design</a>
                  </li>
                </ul>
              </div>

              {/* Quick Contact Form with Backend */}
              <div className="col-lg-4 col-md-12 footer-newsletter">
                <h4>Quick Contact</h4>
                <p>
                  Submit your name and phone number. We’ll reach out to you
                  shortly!
                </p>

                <form
                  onSubmit={this.handleSubmit}
                  className="php-email-form"
                  style={{ textAlign: "center" }}
                >
                  <div
                    className="newsletter-form"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        border: "1px solid /ccc",
                        color: "/fff",
                        padding: "10px",
                        borderRadius: "5px",
                        width: "100%",
                      }}
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      required
                      pattern="[0-9]{10}"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        border: "1px solid /ccc",
                        color: "/fff",
                        padding: "10px",
                        borderRadius: "5px",
                        width: "100%",
                      }}
                    />
                    <input
                      type="submit"
                      value="Submit"
                      style={{
                        marginTop: "10px",
                        backgroundColor: "/ffffff22",
                        border: "1px solid /fff",
                        color: "/fff",
                        padding: "10px 20px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        alignSelf: "center",
                      }}
                    />
                  </div>

                  <div
                    className="loading"
                    style={{ color: "/fff", marginTop: "10px" }}
                  >
                    Loading
                  </div>
                  <div
                    className="error-message"
                    style={{ color: "red", marginTop: "5px", display: "none" }}
                  ></div>
                  <div
                    className="sent-message"
                    style={{ color: "/0f0", marginTop: "5px", display: "none" }}
                  >
                    Your contact request has been sent. Thank you!
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="container copyright text-center mt-4">
            <p>
              <span>Designed & Developed by </span>
              <strong className="px-1 sitename">DGInfoTech</strong>
            </p>
          </div>
        </footer>
      </div>
    );
  }
}

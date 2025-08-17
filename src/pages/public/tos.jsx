import React, { Component } from 'react';
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default class Tos extends Component {
  render() {
    return (
      <div>
        <Navbar />

        {/* Page Title Section */}
        <div
          className="page-title dark-background"
          data-aos="fade"
          style={{ backgroundImage: "url(assets/img/page-title-bg.webp)" }}
        >
          <div className="container position-relative">
            <h1>Terms of Service</h1>
            <p>
              Please read these Terms of Service ("Terms", "Terms of Service") carefully before using our website and services. By accessing or using our services, you agree to be bound by these Terms.
            </p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li className="current">Terms of Service</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Terms Content Section */}
        <div className="container my-5">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By using our website and services, you agree to comply with these Terms. If you do not agree, you must not use our services.
          </p>

          <h2>2. Use of Services</h2>
          <p>
            You may use our services only for lawful purposes and in accordance with these Terms. Unauthorized use may result in termination of access.
          </p>

          <h2>3. Account Registration</h2>
          <p>
            Some services may require you to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All content, software, and materials provided on our site are owned by us or our licensors and are protected by intellectual property laws.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            We are not liable for any direct, indirect, incidental, or consequential damages arising from your use of our services.
          </p>

          <h2>6. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Continued use of our services constitutes acceptance of the updated Terms.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            For questions regarding these Terms, please contact us at <a href="mailto:reachus@dginfo.tech">reachus@dginfo.tech</a>.
          </p>
        </div>

        <Footer />
      </div>
    );
  }
}

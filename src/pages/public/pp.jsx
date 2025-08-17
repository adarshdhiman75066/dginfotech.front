import React, { Component } from 'react';
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default class PrivacyPolicy extends Component {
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
            <h1>Privacy Policy</h1>
            <p>
              Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services.
            </p>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li className="current">Privacy Policy</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Privacy Policy Content Section */}
        <div className="container my-5">
          <h2>1. Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, phone number, and usage data when you interact with our website or services.
          </p>

          <h2>2. How We Use Information</h2>
          <p>
            Your information is used to provide and improve our services, communicate with you, and ensure security. We do not sell or rent your personal information to third parties.
          </p>

          <h2>3. Cookies & Tracking</h2>
          <p>
            Our website may use cookies and similar technologies to enhance user experience and analyze website traffic. You can disable cookies in your browser settings, but some features may not function properly.
          </p>

          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction.
          </p>

          <h2>5. Third-Party Services</h2>
          <p>
            We may use third-party services for analytics, payment processing, or other purposes. These services have their own privacy policies, and we encourage you to review them.
          </p>

          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, update, or request deletion of your personal data. You may also opt-out of marketing communications at any time.
          </p>

          <h2>7. Changes to Privacy Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Updates will be posted on this page, and continued use of our services constitutes acceptance of the revised policy.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            For any questions about this Privacy Policy, please contact us at <a href="mailto:reachus@dginfo.tech">reachus@dginfo.tech</a>.
          </p>
        </div>

        <Footer />
      </div>
    );
  }
}

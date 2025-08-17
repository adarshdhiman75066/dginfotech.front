import React, { Component } from "react";

const today = new Date();
const formattedDate = today.toLocaleDateString("en-GB"); // dd-mm-yyyy format
const username = localStorage.getItem("admin_email") || "DG Admin";

export default class Header extends Component {
  handleLogout = async (e) => {
    e.preventDefault();

    const email = localStorage.getItem("admin_email");
    const session_id = localStorage.getItem("admin_session_id");

    try {
      await fetch("https://host-dginfotech-back.onrender.com/userlogout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, session_id }),
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      // Clear session storage and redirect
      localStorage.removeItem("admin_email");
      localStorage.removeItem("admin_session_id");
      window.location.href = "/ws-admin";
    }
  };

  render() {
    return (
      <div>
        <nav className="main-header navbar navbar-expand navbar-white navbar-light">
          {/* Left navbar links */}
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link" data-widget="pushmenu" href="/admin">
                <i className="fas fa-bars" />
              </a>
            </li>
          </ul>

          {/* Title */}
          <span className="navbar-brand font-weight-bold ml-3" style={{ fontSize: "1.2rem" }}>
            DGInfoTech - Website Admin Panel
          </span>

          {/* Right navbar */}
          <ul className="navbar-nav ml-auto align-items-center">
            <li className="nav-item mr-3 text-black">
              <strong>{formattedDate}</strong>
            </li>
            <li className="nav-item mx-1">
              <div style={{ borderLeft: "1px solid #ccc", height: "24px" }}></div>
            </li>
            <li className="nav-item mr-3 text-black d-flex align-items-center">
              <i className="fas fa-user-circle mr-2" />
              Welcome! {username}
            </li>
            <li className="nav-item mx-1">
              <div style={{ borderLeft: "1px solid #ccc", height: "24px" }}></div>
            </li>
            <li className="nav-item text-black">
              <a className="nav-link" href="/" onClick={this.handleLogout}>
                <i className="fas fa-sign-out-alt" /> Logout
              </a>
            </li>
          </ul>
        </nav>
      </div>
    );
  }
}

import React, { Component } from "react";
import { NavLink } from "react-router-dom";

export default class Navbar extends Component {
  componentDidMount() {
    this.toggleScrolled();
    window.addEventListener("scroll", this.toggleScrolled);
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.toggleScrolled);
  }

  toggleScrolled = () => {
    const body = document.body;
    const header = document.querySelector("#header");
    if (
      header &&
      (header.classList.contains("scroll-up-sticky") ||
        header.classList.contains("sticky-top") ||
        header.classList.contains("fixed-top"))
    ) {
      window.scrollY > 100
        ? body.classList.add("scrolled")
        : body.classList.remove("scrolled");
    }
  };

  toggleMobileNav = () => {
    const body = document.body;
    const toggleBtn = document.querySelector(".mobile-nav-toggle");
    body.classList.toggle("mobile-nav-active");
    if (toggleBtn) {
      toggleBtn.classList.toggle("bi-list");
      toggleBtn.classList.toggle("bi-x");
    }
  };

  render() {
    return (
      <header id="header" className="header d-flex align-items-center fixed-top">
        <div className="container-fluid container-xl position-relative d-flex align-items-center">
          <NavLink to="/" className="logo d-flex align-items-center me-auto">
            <img src="/assets/img/logo.png" alt="logo" />
            <h1 className="sitename">DGInfo.Tech</h1>
          </NavLink>

          <nav id="navmenu" className="navmenu">
            <ul>
              <li>
                <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
              </li>
              <li>
                <NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>Services</NavLink>
              </li>
              <li>
                <NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>Products</NavLink>
              </li>
              <li>
                <NavLink to="/portfolio" className={({ isActive }) => isActive ? "active" : ""}>Portfolio</NavLink>
              </li>
              <li>
                <NavLink to="/blogs" className={({ isActive }) => isActive ? "active" : ""}>Blog</NavLink>
              </li>
            </ul>

            <i
              className="mobile-nav-toggle d-xl-none bi bi-list"
              onClick={this.toggleMobileNav}
              style={{ cursor: "pointer" }}
            ></i>
          </nav>

          <NavLink to="/contact" className="cta-btn">Contact Us</NavLink>
        </div>
      </header>
    );
  }
}

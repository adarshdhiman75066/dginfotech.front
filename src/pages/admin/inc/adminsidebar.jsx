import React, { Component } from "react";

export default class Menu extends Component {
  render() {
    return (
      <aside
        className="main-sidebar sidebar-dark-primary elevation-4 layout-fixed"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Brand Logo */}
        <a href="/ws-admin/dashboard" className="brand-link text-center">
          <img src="/assets/img/logo.png" alt="DgInfotech logo" height={50} />
        </a>

        {/* Sidebar */}
        <div
          className="sidebar"
          style={{ height: "calc(100vh - 60px)", overflowY: "auto" }}
        >
          <nav className="mt-2">
            <ul
              className="nav nav-pills nav-sidebar flex-column"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
              {/* Menu items (unchanged) */}
              <li className="nav-item has-treeview">
                <a href="/ws-admin/dashboard" className="nav-link">
                  <i className="nav-icon fas fa-tachometer-alt" />
                  <p>Dashboard</p>
                </a>
              </li>

              <li className="nav-item">
                <a href="/ws-admin/blogs" className="nav-link">
                  <i className="nav-icon fas fa-blog" />
                  <p>Blogs</p>
                </a>
              </li>

              <li className="nav-item has-treeview">
                <a href="/ws-admin/billing-system" className="nav-link">
                  <i className="nav-icon fas fa-file-invoice-dollar" />
                  <p>
                    Billing System
                    <i className="right fas fa-angle-left" />
                  </p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a href="/ws-admin/billing-system/add" className="nav-link">
                      <i className="far fa-circle nav-icon" />
                      <p>Add Bill</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      href="/ws-admin/billing-system/manage"
                      className="nav-link"
                    >
                      <i className="far fa-circle nav-icon" />
                      <p>Manage Bill</p>
                    </a>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <a href="/ws-admin/letterhead-management" className="nav-link">
                  <i className="nav-icon fas fa-file-signature" />
                  <p>Letterhead Management</p>
                </a>
              </li>

              <li className="nav-item">
                <a href="/ws-admin/enquiry-management" className="nav-link">
                  <i className="nav-icon fas fa-question-circle" />
                  <p>Enquiry Management</p>
                </a>
              </li>

              <li className="nav-item">
                <a href="/ws-admin/quick-contact" className="nav-link">
                  <i className="nav-icon fas fa-phone-alt" />
                  <p>Quick Contact</p>
                </a>
              </li>

              <li className="nav-item">
                <a href="/ws-admin/active-clients" className="nav-link">
                  <i className="nav-icon fas fa-users" />
                  <p>Active Clients</p>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    );
  }
}

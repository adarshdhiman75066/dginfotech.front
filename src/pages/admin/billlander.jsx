import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";


export default class BillLander extends Component {
  render() {
    return (
      <div>
      <Header />
      <Sidebar />
      <div className="content-wrapper">
        <div className="wrapper">
        {/* Content Header (Page header) */}
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1>Billing System</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">
                    <a href="/ws-admin/dashboard">Dashboard</a>
                  </li>
                  <li className="breadcrumb-item active">Billing System</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Main content */}
        <section className="content">
          <div className="container-fluid">
          {/* Action Buttons */}
          <div className="row">
            <div className="col-md-3">
            <a href="/ws-admin/billing-system/add" className="btn btn-primary btn-block">
              <i className="fas fa-plus-circle mr-2"></i> Add Bill
            </a>
            </div>
            <div className="col-md-3">
              <a href="/ws-admin/billing-system/manage" className="btn btn-success btn-block">
                <i className="fas fa-tasks mr-2"></i> Manage Bill
              </a>
            </div>
          </div>
          </div>
        </section>
        </div>
      </div>
 
    </div>
  );
}
}

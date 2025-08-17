import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";

const formattedDate = new Date().toLocaleDateString("en-GB");

// Define a default state to prevent rendering errors before the data is fetched
const initialState = {
  new_enquiries: 0,
  active_projects: 0,
  completed_projects: 0,
  error: null,
};

export default class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = initialState;
  }

  // Lifecycle method to fetch data after the component mounts
  componentDidMount() {
    this.fetchAdminStats();
  }

  fetchAdminStats = async () => {
    try {
      const response = await fetch("https://host-dginfotech-back.onrender.com/api/admin/stats"); // Adjust the URL if needed
      
      // Check if the response is OK
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Update the component state with the fetched data
      this.setState({
        new_enquiries: data.new_enquiries,
        active_projects: data.active_projects,
        completed_projects: data.completed_projects,
        error: null, // Clear any previous errors
      });

    } catch (error) {
      console.error("Failed to fetch admin stats:", error);
      this.setState({
        error: "Failed to load dashboard data.",
        // Reset counts to 0 in case of an error
        ...initialState 
      });
    }
  };

  render() {
    const { new_enquiries, active_projects, completed_projects, error } = this.state;

    return (
      <div>
        <Header />
        <Sidebar />
        <div className="content-wrapper">
          <div className="wrapper">
            {/* Content Header (Page header) */}
            <div className="content-header">
              <div className="container-fluid">
                <div className="row mb-2">
                  <div className="col-sm-6">
                    <h1 className="m-0">Dashboard</h1>
                  </div>
                </div>
              </div>
            </div>
            {/* /.content-header */}
            
            {/* Main content */}
            <section className="content">
              <div className="container-fluid">
                {error && <div className="alert alert-danger">{error}</div>}
                
                {/* Info boxes */}
                <div className="row">
                  {/* New Enquiries Box */}
                  <div className="col-md-3">
                    <div className="info-box">
                      <span className="info-box-icon bg-info elevation-1">
                        <i className="fas fa-search" />
                      </span>
                      <div className="info-box-content">
                        <span className="info-box-text">New Enquiries</span>
                        <span className="info-box-number">{new_enquiries}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Active Projects Box */}
                  <div className="col-md-3">
                    <div className="info-box mb-3">
                      <span className="info-box-icon bg-success elevation-1">
                        <i className="fas fa-tools" />
                      </span>
                      <div className="info-box-content">
                        <span className="info-box-text">Active Projects</span>
                        <span className="info-box-number">{active_projects}</span>
                      </div>
                    </div>
                  </div>

                  {/* Completed Projects Box */}
                  <div className="col-md-3">
                    <div className="info-box mb-3">
                      <span className="info-box-icon bg-danger elevation-1">
                        <i className="fas fa-check-circle" />
                      </span>
                      <div className="info-box-content">
                        <span className="info-box-text">Completed Projects</span>
                        <span className="info-box-number">{completed_projects}</span>
                      </div>
                    </div>
                  </div>

                  {/* Last Billing Date Box (Keeping this hardcoded as it's not in your API) */}
                  <div className="col-md-3">
                    <div className="info-box mb-3">
                      <span className="info-box-icon bg-warning elevation-1">
                        <i className="fas fa-calendar" />
                      </span>
                      <div className="info-box-content">
                        <span className="info-box-text">Last Billing Date</span>
                        <span className="info-box-number">{formattedDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* /.content */}
          </div>
        </div>
      </div>
    );
  }
}
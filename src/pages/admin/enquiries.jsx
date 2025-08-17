import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";

export default class enquiries extends Component {
  constructor(props) {
    super(props);
    this.state = {
      enquiries: [],
      loading: true,
      selectedEnquiry: null,
      showDetailsModal: false,
      showApproveModal: false,

      // approve form fields
      deliveryDate: "",
      billingDetails: "",
      projectTitle: "",
      projectDescription: "",
      projectReference: "",
      projectManager: ""
    };
  }

  componentDidMount() {
    this.fetchEnquiries();
  }

  async fetchEnquiries() {
    try {
      const response = await fetch("https://host-dginfotech-back.onrender.com/api/enquiries");
      const data = await response.json();
      this.setState({ enquiries: data.data, loading: false });
    } catch (error) {
      console.error("Error fetching enquiries:", error);
      this.setState({ loading: false });
    }
  }

  handleDeny = async (id) => {
    try {
      await fetch(`https://host-dginfotech-back.onrender.com/api/enquiries/${id}/deny`, {
        method: "DELETE",
      });
      this.setState((prevState) => ({
        enquiries: prevState.enquiries.filter((enq) => enq.id !== id),
      }));
    } catch (error) {
      console.error("Error denying enquiry:", error);
    }
  };

  handleApproveClick = (enquiry) => {
    this.setState({
      selectedEnquiry: enquiry,
      showApproveModal: true,

      // reset form
      deliveryDate: "",
      billingDetails: "",
      projectTitle: "",
      projectDescription: "",
      projectReference: "",
      projectManager: ""
    });
  };

  handleApproveSubmit = async () => {
    const { 
      selectedEnquiry, 
      deliveryDate, 
      billingDetails, 
      projectTitle, 
      projectDescription, 
      projectReference, 
      projectManager 
    } = this.state;

    if (!deliveryDate || !billingDetails || !projectTitle || !projectDescription || !projectManager) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await fetch(`https://host-dginfotech-back.onrender.com/api/enquiries/${selectedEnquiry.id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...selectedEnquiry,
          delivery_date: deliveryDate,
          billing_details: billingDetails,
          project_title: projectTitle,
          project_description: projectDescription,
          project_reference: projectReference,
          project_manager: projectManager
        }),
      });

      this.setState((prevState) => ({
        enquiries: prevState.enquiries.filter((enq) => enq.id !== selectedEnquiry.id),
        selectedEnquiry: null,
        showApproveModal: false,
        deliveryDate: "",
        billingDetails: "",
        projectTitle: "",
        projectDescription: "",
        projectReference: "",
        projectManager: ""
      }));
    } catch (error) {
      console.error("Error approving enquiry:", error);
    }
  };

  render() {
    const { 
      enquiries, 
      loading, 
      selectedEnquiry, 
      showDetailsModal, 
      showApproveModal, 
      deliveryDate, 
      billingDetails,
      projectTitle,
      projectDescription,
      projectReference,
      projectManager
    } = this.state;

    return (
      <div>
        <Header />
        <Sidebar />
        <div className="content-wrapper">
          <div className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1>Enquiries</h1>
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <a href="/ws-admin/dashboard">Dashboard</a>
                    </li>
                    <li className="breadcrumb-item active">Enquiries</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <section className="content">
            <div className="container-fluid">
              {loading ? (
                <div className="text-center p-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              ) : (
                <div className="row">
                  {enquiries.map((enq) => (
                    <div className="col-md-3" key={enq.id}>
                      <div className="card mb-4 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title">{enq.name}</h5>
                          <p className="card-text">
                            <strong>Email:</strong> {enq.email} <br />
                            <strong>Phone:</strong> {enq.phone} <br />
                            <strong>Service:</strong> {enq.service}
                          </p>
                          <div className="d-flex justify-content-between">
                            <button
                              className="btn btn-info btn-sm"
                              onClick={() => this.setState({ selectedEnquiry: enq, showDetailsModal: true })}
                            >
                              View
                            </button>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => this.handleApproveClick(enq)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => this.handleDeny(enq.id)}
                            >
                              Deny
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Details Modal */}
        {showDetailsModal && selectedEnquiry && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Enquiry Details</h5>
                  <button
                    type="button"
                    className="close"
                    onClick={() => this.setState({ showDetailsModal: false })}
                  >
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <p><strong>Name:</strong> {selectedEnquiry.name}</p>
                  <p><strong>Email:</strong> {selectedEnquiry.email}</p>
                  <p><strong>Phone:</strong> {selectedEnquiry.phone}</p>
                  <p><strong>Service:</strong> {selectedEnquiry.service}</p>
                  <p><strong>Budget:</strong> {selectedEnquiry.budget}</p>
                  <p><strong>Timeline:</strong> {selectedEnquiry.timeline}</p>
                  <p><strong>Idea:</strong> {selectedEnquiry.idea}</p>
                  <p><strong>Description:</strong> {selectedEnquiry.description}</p>
                  <p><strong>Reference:</strong> {selectedEnquiry.reference}</p>
                  <p><strong>Consent:</strong> {selectedEnquiry.consent ? "Yes" : "No"}</p>
                  <p><strong>Submitted At:</strong> {selectedEnquiry.submitted_at}</p>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => this.setState({ showDetailsModal: false })}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Approve Modal */}
        {showApproveModal && selectedEnquiry && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Approve Enquiry</h5>
                  <button
                    type="button"
                    className="close"
                    onClick={() => this.setState({ showApproveModal: false })}
                  >
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <label>Project Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={projectTitle}
                      onChange={(e) => this.setState({ projectTitle: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Project Description *</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={projectDescription}
                      onChange={(e) => this.setState({ projectDescription: e.target.value })}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label>Reference (Link / File)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Reference link or notes"
                      value={projectReference}
                      onChange={(e) => this.setState({ projectReference: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Project Manager *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Assign project manager"
                      value={projectManager}
                      onChange={(e) => this.setState({ projectManager: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Expected Delivery Date *</label>
                    <input
                      type="date"
                      className="form-control"
                      value={deliveryDate}
                      onChange={(e) => this.setState({ deliveryDate: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Billing Details (Advance / Token) *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. ₹10,000 advance"
                      value={billingDetails}
                      onChange={(e) => this.setState({ billingDetails: e.target.value })}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-success"
                    onClick={this.handleApproveSubmit}
                  >
                    Confirm Approve
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => this.setState({ showApproveModal: false })}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    );
  }
}
import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";

export default class QuickContacts extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contacts: [],
      loading: true,
      selectedContact: null,
      showDetailsModal: false,
      showApproveModal: false,

      // Approve form fields
      projectTitle: "",
      projectDescription: "",
      reference: "",
      projectManager: "",
      billingDetails: "",
      deliveryDate: "",

      // State for UI messages
      errorMessage: null,
    };
  }

  componentDidMount() {
    this.fetchContacts();
  }

  // NOTE: This function assumes you have a FastAPI endpoint at /api/quickcontacts
  // that returns data in the format { "data": [...] }.
  async fetchContacts() {
    try {
      const response = await fetch("https://host-dginfotech-back.onrender.com/api/quickcontacts");
      const data = await response.json();
      this.setState({ contacts: data.data, loading: false });
    } catch (error) {
      console.error("Error fetching quick contacts:", error);
      this.setState({ loading: false });
    }
  }

  // NOTE: This function assumes you have a FastAPI endpoint at /api/quickcontacts/{id}/deny
  // with a DELETE method.
  handleDeny = async (id) => {
    try {
      await fetch(`https://host-dginfotech-back.onrender.com/api/quickcontacts/${id}/deny`, {
        method: "DELETE",
      });
      this.setState((prevState) => ({
        contacts: prevState.contacts.filter((qc) => qc.id !== id),
      }));
    } catch (error) {
      console.error("Error denying contact:", error);
    }
  };

  handleApproveClick = (contact) => {
    this.setState({
      selectedContact: contact,
      showApproveModal: true,
      // Reset form fields and any previous error message
      projectTitle: "",
      projectDescription: "",
      reference: "",
      projectManager: "",
      billingDetails: "",
      deliveryDate: "",
      errorMessage: null,
    });
  };

  // NOTE: This function assumes you have a FastAPI endpoint at /api/quickcontacts/{id}/approve
  // that accepts a payload matching the ProjectApproveRequest Pydantic model.
  handleApproveSubmit = async () => {
    const {
      selectedContact,
      projectTitle,
      projectDescription,
      reference,
      projectManager,
      billingDetails,
      deliveryDate
    } = this.state;

    // Validate that all required fields are filled.
    if (!projectTitle || !projectDescription || !projectManager || !billingDetails || !deliveryDate) {
      this.setState({ errorMessage: "Please fill in all required fields." });
      return;
    }

    // Combine the existing contact data with the new project data
    const payload = {
      ...selectedContact,
      project_title: projectTitle,
      project_description: projectDescription,
      reference: reference,
      project_manager: projectManager,
      billing_details: billingDetails,
      delivery_date: deliveryDate
    };

    try {
      const response = await fetch(`https://host-dginfotech-back.onrender.com/api/quickcontacts/${selectedContact.id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Failed to approve contact.");
      }

      this.setState((prevState) => ({
        contacts: prevState.contacts.filter((qc) => qc.id !== selectedContact.id),
        selectedContact: null,
        showApproveModal: false,
        projectTitle: "",
        projectDescription: "",
        reference: "",
        projectManager: "",
        billingDetails: "",
        deliveryDate: "",
        errorMessage: null,
      }));
    } catch (error) {
      console.error("Error approving contact:", error);
      this.setState({ errorMessage: error.message || "An unexpected error occurred." });
    }
  };

  render() {
    const {
      contacts,
      loading,
      selectedContact,
      showDetailsModal,
      showApproveModal,
      projectTitle,
      projectDescription,
      reference,
      projectManager,
      billingDetails,
      deliveryDate,
      errorMessage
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
                  <h1>Quick Contacts</h1>
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <a href="/ws-admin/dashboard">Dashboard</a>
                    </li>
                    <li className="breadcrumb-item active">Quick Contacts</li>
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
                  {contacts.map((qc) => (
                    <div className="col-md-3" key={qc.id}>
                      <div className="card mb-4 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title">{qc.name}</h5>
                          <p className="card-text">
                            <strong>Phone:</strong> {qc.phone} <br />
                            <strong>Subject:</strong> {qc.subject || "—"}
                          </p>
                          <div className="d-flex justify-content-between">
                            <button
                              className="btn btn-info btn-sm"
                              onClick={() =>
                                this.setState({
                                  selectedContact: qc,
                                  showDetailsModal: true,
                                })
                              }
                            >
                              View
                            </button>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => this.handleApproveClick(qc)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => this.handleDeny(qc.id)}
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
        {showDetailsModal && selectedContact && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Contact Details</h5>
                  <button
                    type="button"
                    className="close"
                    onClick={() => this.setState({ showDetailsModal: false })}
                  >
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <p><strong>Name:</strong> {selectedContact.name}</p>
                  <p><strong>Phone:</strong> {selectedContact.phone}</p>
                  <p><strong>Subject:</strong> {selectedContact.subject || "—"}</p>
                  <p><strong>Message:</strong> {selectedContact.message || "—"}</p>
                  <p><strong>Created At:</strong> {new Date(selectedContact.created_at).toLocaleString()}</p>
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
        {showApproveModal && selectedContact && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-md" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Approve Quick Contact</h5>
                  <button
                    type="button"
                    className="close"
                    onClick={() => this.setState({ showApproveModal: false })}
                  >
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  {errorMessage && (
                    <div className="alert alert-danger" role="alert">
                      {errorMessage}
                    </div>
                  )}
                  <div className="form-group">
                    <label>Project Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={projectTitle}
                      onChange={(e) => this.setState({ projectTitle: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Project Description</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={projectDescription}
                      onChange={(e) => this.setState({ projectDescription: e.target.value })}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label>Reference</label>
                    <input
                      type="text"
                      className="form-control"
                      value={reference}
                      onChange={(e) => this.setState({ reference: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Project Manager</label>
                    <input
                      type="text"
                      className="form-control"
                      value={projectManager}
                      onChange={(e) => this.setState({ projectManager: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Billing Details (Advance / Token)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. ₹10,000 advance"
                      value={billingDetails}
                      onChange={(e) => this.setState({ billingDetails: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Expected Delivery Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={deliveryDate}
                      onChange={(e) => this.setState({ deliveryDate: e.target.value })}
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

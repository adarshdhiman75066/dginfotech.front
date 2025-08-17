import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";

// Note: This component assumes a running FastAPI server at http://127.0.0.1:8000
// and a database table named 'active_clients'.
// It also assumes you have Font Awesome or similar icon library for the eye and check icons.

export default class ActiveClients extends Component {
  constructor(props) {
    super(props);
    this.state = {
      clients: [],
      loading: true,
      selectedClient: null,
      showDetailsModal: false,
      errorMessage: null,
    };
  }

  componentDidMount() {
    this.fetchClients();
  }

  // Fetches the list of active clients from the backend API.
  async fetchClients() {
    this.setState({ loading: true, errorMessage: null });
    try {
      const response = await fetch("https://host-dginfotech-back.onrender.com/api/activeclients");
      if (!response.ok) {
        throw new Error("Failed to fetch active clients.");
      }
      const data = await response.json();
      this.setState({ clients: data.data, loading: false });
    } catch (error) {
      console.error("Error fetching active clients:", error);
      this.setState({
        loading: false,
        errorMessage: "Error fetching clients. Please check the backend server.",
      });
    }
  }

  // Handles the "View" button click to display client details in a modal.
  handleView = (client) => {
    this.setState({
      selectedClient: client,
      showDetailsModal: true,
    });
  };

  // Handles the "Mark as Completed" button click.
  // NOTE: This assumes a new API endpoint exists to handle the completion logic.
  async handleComplete(id) {
    try {
      const response = await fetch(
        `https://host-dginfotech-back.onrender.com/api/activeclients/${id}/complete`,
        {
          method: "POST",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to mark project as completed.");
      }
      // Optimistically update the UI by removing the completed client from the list
      this.setState((prevState) => ({
        clients: prevState.clients.filter((client) => client.id !== id),
      }));
    } catch (error) {
      console.error("Error marking project as completed:", error);
      this.setState({ errorMessage: error.message });
    }
  }

  render() {
    const { clients, loading, selectedClient, showDetailsModal, errorMessage } =
      this.state;

    return (
      <div className="wrapper">
        <Header />
        <Sidebar />
        <div className="content-wrapper">
          {/* Breadcrumb section */}
          <section className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1>Active Clients</h1>
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <a href="/ws-admin/dashboard">Dashboard</a>
                    </li>
                    <li className="breadcrumb-item active">Active Clients</li>
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* Main content */}
          <section className="content">
            <div className="container-fluid">
              {loading ? (
                <div className="text-center p-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              ) : errorMessage ? (
                <div className="alert alert-danger" role="alert">
                  {errorMessage}
                </div>
              ) : clients.length > 0 ? (
                <div className="card">
                  <div className="card-body">
                    <table className="table table-striped table-hover">
                      <thead>
                        <tr>
                          <th>Client Name</th>
                          <th>Phone</th>
                          <th>Project</th>
                          <th>Project Manager</th>
                          <th>Delivery Date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clients.map((client) => (
                          <tr key={client.id}>
                            <td>{client.client_name}</td>
                            <td>{client.contact_phone}</td>
                            <td>{client.project_title}</td>
                            <td>{client.project_manager}</td>
                            <td>
                              {new Date(client.delivery_date).toLocaleDateString()}
                            </td>
                            <td>
                              <button
                                className="btn btn-info btn-sm mr-2"
                                onClick={() => this.handleView(client)}
                              >
                                <i className="fas fa-eye"></i> View
                              </button>
                              <button
                                className="btn btn-success btn-sm"
                                onClick={() => this.handleComplete(client.id)}
                              >
                                <i className="fas fa-check"></i> Mark as Completed
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="alert alert-info" role="alert">
                  No active clients found.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Details Modal */}
        {showDetailsModal && selectedClient && (
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Client Details</h5>
                  <button
                    type="button"
                    className="close"
                    onClick={() => this.setState({ showDetailsModal: false })}
                  >
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <p>
                    <strong>Client Name:</strong> {selectedClient.client_name}
                  </p>
                  <p>
                    <strong>Contact Phone:</strong> {selectedClient.contact_phone}
                  </p>
                  <p>
                    <strong>Project Title:</strong> {selectedClient.project_title}
                  </p>
                  <p>
                    <strong>Project Description:</strong>{" "}
                    {selectedClient.project_description}
                  </p>
                  <p>
                    <strong>Delivery Date:</strong>{" "}
                    {new Date(selectedClient.delivery_date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Advance/Token:</strong> {selectedClient.advance_token}
                  </p>
                  <p>
                    <strong>Project Manager:</strong> {selectedClient.project_manager}
                  </p>
                  <p>
                    <strong>Project Reference:</strong>{" "}
                    {selectedClient.project_reference || "—"}
                  </p>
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
        <Footer />
      </div>
    );
  }
}

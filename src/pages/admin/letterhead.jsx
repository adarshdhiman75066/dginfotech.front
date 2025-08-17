import React, { Component } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";

export default class Letterhead extends Component {
  constructor(props) {
    super(props);
    this.state = {
      letters: [],
      searchRef: "",
      formData: {
        date: "",
        refNumber: "",
        userRefNumber: "",
        issuedTo: "",
        issuedBy: "",
        subject: "",
        content: "",
      },
      viewLetter: null,
    };
  }

  componentDidMount() {
    this.fetchLetters();
  }

  // Fetch from backend
  fetchLetters = async () => {
    try {
      const res = await fetch("https://host-dginfotech-back.onrender.com/api/letters");
      const data = await res.json();
      this.setState({ letters: data });
    } catch (err) {
      console.error("Error fetching letters", err);
    }
  };

  // Generate reference number dynamically
  generateRefNumber = (date, userRefNumber) => {
    if (!date || !userRefNumber) return "";
    const month = new Date(date).getMonth() + 1; // month number
    const monthLetter = new Date(date)
      .toLocaleString("default", { month: "long" })
      .charAt(0)
      .toLowerCase();
    return `DGILH/${month}${monthLetter}/${userRefNumber}`;
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = {
      ...this.state.formData,
      [name]: value,
    };

    if (name === "date" || name === "userRefNumber") {
      updatedForm.refNumber = this.generateRefNumber(
        name === "date" ? value : updatedForm.date,
        name === "userRefNumber" ? value : updatedForm.userRefNumber
      );
    }

    this.setState({ formData: updatedForm });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://host-dginfotech-back.onrender.com/api/addletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: this.state.formData.date,
          ref_number: this.state.formData.refNumber,
          issued_to: this.state.formData.issuedTo,
          issued_by: this.state.formData.issuedBy,
          subject: this.state.formData.subject,
          content: this.state.formData.content,
        }),
      });

      if (!res.ok) throw new Error("Failed to add letter");

      this.setState({
        formData: {
          date: "",
          refNumber: "",
          userRefNumber: "",
          issuedTo: "",
          issuedBy: "",
          subject: "",
          content: "",
        },
      });
      this.fetchLetters();
    } catch (err) {
      console.error(err);
      alert("Error adding letter");
    }
  };

  handleSearchChange = (e) => {
    this.setState({ searchRef: e.target.value });
  };

  render() {
    const { letters, searchRef, formData, viewLetter } = this.state;
    const filteredLetters = letters.filter((l) =>
      l.ref_number.toLowerCase().includes(searchRef.toLowerCase())
    );

    return (
      <div className="wrapper">
        <Header />
        <Sidebar />
        <div className="content-wrapper">
          <section className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1>Letterhead Management</h1>
                </div>
                <div className="col-sm-6 text-right">
                  <a
                    href="/letterhead.docx"
                    download="letterhead.docx"
                    className="btn btn-success"
                  >
                    <i className="fas fa-download"></i> Download Template
                  </a>
                </div>
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">
                    <a href="/ws-admin/dashboard">Dashboard</a>
                  </li>
                  <li className="breadcrumb-item active">Letterhead</li>
                </ol>
              </div>
            </div>
          </section>

          <section className="content-header">
            <div className="container-fluid">
              <div className="row">
                {/* Form */}
                <div className="col-md-6">
                  <form onSubmit={this.handleSubmit}>
                    <div className="form-row">
                      <div className="form-group col-md-6">
                        <label>Date</label>
                        <input
                          type="date"
                          className="form-control"
                          name="date"
                          value={formData.date}
                          onChange={this.handleChange}
                          required
                        />
                      </div>
                      <div className="form-group col-md-6">
                        <label>Reference Number</label>
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            name="userRefNumber"
                            value={formData.userRefNumber}
                            onChange={this.handleChange}
                            placeholder="Enter last digits (e.g. 123)"
                            required
                          />
                          <div className="input-group-append">
                            <span className="input-group-text">
                              {formData.refNumber || "DGILH/..."}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group col-md-6">
                        <label>Issued To</label>
                        <input
                          type="text"
                          className="form-control"
                          name="issuedTo"
                          value={formData.issuedTo}
                          onChange={this.handleChange}
                          required
                        />
                      </div>
                      <div className="form-group col-md-6">
                        <label>Issued By</label>
                        <input
                          type="text"
                          className="form-control"
                          name="issuedBy"
                          value={formData.issuedBy}
                          onChange={this.handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        name="subject"
                        value={formData.subject}
                        onChange={this.handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Content</label>
                      <textarea
                        className="form-control"
                        name="content"
                        rows="4"
                        value={formData.content}
                        onChange={this.handleChange}
                        required
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary">
                      Add Letter
                    </button>
                  </form>
                </div>

                {/* Table */}
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by Reference Number"
                      value={searchRef}
                      onChange={this.handleSearchChange}
                    />
                  </div>
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Reference Number</th>
                        <th>Issued To</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLetters.map((letter) => (
                        <tr key={letter.id}>
                          <td>{letter.date}</td>
                          <td>{letter.ref_number}</td>
                          <td>{letter.issued_to}</td>
                          <td>
                            <button
                              className="btn btn-info btn-sm"
                              onClick={() =>
                                this.setState({ viewLetter: letter })
                              }
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Modal */}
        {viewLetter && (
          <div
            className="modal fade show"
            style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Letter Details</h5>
                  <button
                    type="button"
                    className="close"
                    onClick={() => this.setState({ viewLetter: null })}
                  >
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <p>
                    <strong>Date:</strong> {viewLetter.date}
                  </p>
                  <p>
                    <strong>Reference No:</strong> {viewLetter.ref_number}
                  </p>
                  <p>
                    <strong>Issued To:</strong> {viewLetter.issued_to}
                  </p>
                  <p>
                    <strong>Issued By:</strong> {viewLetter.issued_by}
                  </p>
                  <p>
                    <strong>Subject:</strong> {viewLetter.subject}
                  </p>
                  <p>
                    <strong>Content:</strong> {viewLetter.content}
                  </p>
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

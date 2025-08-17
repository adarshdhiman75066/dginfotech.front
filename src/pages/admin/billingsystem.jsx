import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";

export default function BillingSystem() {
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBill, setSelectedBill] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const response = await fetch("https://host-dginfotech-back.onrender.com/api/bills");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setBills(data);
        setFilteredBills(data);
      } catch (e) {
        setError("Failed to fetch billing data. Please check the API endpoint.");
        console.error("Error fetching bills:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, []);

  useEffect(() => {
    const results = bills.filter((bill) =>
      (bill.bill_no || "").toString().toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBills(results);
  }, [searchTerm, bills]);

  return (
    <div className="wrapper">
      <Header />
      <Sidebar />
      <div className="content-wrapper">
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1>Manage Bills</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">
                    <a href="/ws-admin/dashboard">Dashboard</a>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="/ws-admin/billing-system">Billing System</a>
                  </li>
                  <li className="breadcrumb-item active">Manage Bills</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-header border-transparent">
                <h3 className="card-title">Bill Records</h3>
                <div className="card-tools">
                  <button
                    className="btn btn-sm btn-info float-right"
                    onClick={() => navigate("/ws-admin/billing-system/add")}
                  >
                    Add New Bill
                  </button>
                </div>
              </div>
              <div className="card-body">
                <div className="input-group mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by Bill No."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <div className="input-group-append">
                    <span className="input-group-text">
                      <i className="fas fa-search"></i>
                    </span>
                  </div>
                </div>

                {loading ? (
                  <p>Loading...</p>
                ) : error ? (
                  <p className="text-danger">{error}</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table m-0">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Bill No.</th>
                          <th>Customer Name</th>
                          <th>Total Amount</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredBills.length > 0 ? (
                          filteredBills.map((bill) => (
                            <tr key={bill.id}>
                              <td>
                                {bill.billing_date
                                  ? new Date(bill.billing_date).toLocaleDateString()
                                  : "N/A"}
                              </td>
                              <td>{bill.bill_no || "N/A"}</td>
                              <td>{bill.customer_name || "N/A"}</td>
                              <td>
                                ₹
                                {typeof bill.total_amount === "number"
                                  ? bill.total_amount.toFixed(2)
                                  : "0.00"}
                              </td>
                              <td>
                                <button
                                  className="btn btn-sm btn-primary"
                                  data-toggle="modal"
                                  data-target="#billModal"
                                  onClick={() => setSelectedBill(bill)}
                                >
                                  <i className="fas fa-eye"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No bills found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Modal */}
      <div
        className="modal fade"
        id="billModal"
        tabIndex="-1"
        role="dialog"
        aria-labelledby="billModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="billModalLabel">
                Bill Details
              </h5>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">
              {selectedBill ? (
                <>
                  <p><strong>Bill No:</strong> {selectedBill.bill_no}</p>
                  <p><strong>Date:</strong> {new Date(selectedBill.billing_date).toLocaleDateString()}</p>
                  <p><strong>Customer:</strong> {selectedBill.customer_name}</p>
                  <p><strong>Contact:</strong> {selectedBill.customer_contact}</p>

                  <table className="table table-bordered mt-3">
                    <thead>
                      <tr>
                        <th>Service / Product</th>
                        <th>Rate</th>
                        <th>Quantity</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedBill.products?.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.service || item.name}</td>
                          <td>₹{item.rate || item.price}</td>
                          <td>{item.quantity}</td>
                          <td>₹{item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p><strong>Payment Mode:</strong> {selectedBill.payment_mode}</p>
                  <h5 className="mt-3"><strong>Total:</strong> ₹{selectedBill.total_amount?.toFixed(2)}</h5>
                </>
              ) : (
                <p>No bill selected.</p>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-dismiss="modal">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

import React, { useState, useEffect } from "react";
import Header from "./inc/adminheader";
import Sidebar from "./inc/adminsidebar";
import Footer from "./inc/adminfooter";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function InvoiceApp() {
  const [form, setForm] = useState({
    customerName: "",
    customerId: "",
    customerPhone: "",
    billNoSuffix: "",
    date: "",
    paymentMode: "",
    billPrefix: "",
  });

  const [items, setItems] = useState([
    { service: "", rate: "", quantity: 1, price: "0.00" },
  ]);

  useEffect(() => {
    const today = new Date();
    const mm = today.getMonth() + 1;
    const monthLetter = today
      .toLocaleString("default", { month: "short" })
      .charAt(0)
      .toLowerCase();
    const prefix = `DGIB/${mm}${monthLetter}/`;
    setForm((f) => ({
      ...f,
      date: today.toISOString().split("T")[0],
      billPrefix: prefix,
    }));
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    if (field === "rate" || field === "quantity") {
      const rate = parseFloat(newItems[index].rate) || 0;
      const qty = parseFloat(newItems[index].quantity) || 0;
      newItems[index].price = (rate * qty).toFixed(2);
    }
    setItems(newItems);
  };

  const addRow = () => {
    setItems([...items, { service: "", rate: "", quantity: 1, price: "0.00" }]);
  };

  const resetForm = () => {
    setForm((f) => ({
      ...f,
      customerName: "",
      customerId: "",
      customerPhone: "",
      paymentMode: "",
      billNoSuffix: "",
    }));
    setItems([{ service: "", rate: "", quantity: 1, price: "0.00" }]);
  };

  const grandTotal = items
    .reduce((sum, item) => sum + parseFloat(item.price || 0), 0)
    .toFixed(2);

  const saveBill = async () => {
    const billData = {
      ...form,
      billNo: form.billPrefix + form.billNoSuffix,
      items,
      grandTotal,
    };

    try {
      // Save to backend
      await fetch("https://host-dginfotech-back.onrender.com/addbill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(billData),
      });

      // Capture the invoice HTML
      const invoiceElement = document.querySelector(".invoice-print-area");
      const canvas = await html2canvas(invoiceElement, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");

      // Create jsPDF instance
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

      // Save file with bill number
      pdf.save(`${billData.billNo}.pdf`);
    } catch (err) {
      console.error("Error saving bill:", err);
    }
  };
  
  return (
    <div>
      <Header />
      <Sidebar />
      <div className="content-wrapper">
        <div className="wrapper">
          <section className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1>Add Bill</h1>
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <a href="/ws-admin/dashboard">Dashboard</a>
                    </li>
                    <li className="breadcrumb-item">
                      <a href="/ws-admin/billing-system">Billing System</a>
                    </li>
                    <li className="breadcrumb-item active">Add Bill</li>
                  </ol>
                </div>
              </div>
            </div>
          </section>

          <section className="content">
            <div className="container-fluid invoice-box invoice-print-area">
              <div className="text-center mb-4">
                <img
                  src="/assets/img/logo.png"
                  alt="Company Logo"
                  style={{ maxHeight: 80 }}
                />
                <br />
                <strong>DG InfoTech</strong>
                <br />
                #571, Model Colony, Yamuna Nagar HR 135001
                <br />
                Phone: +91 9817126375
              </div>

              <form>
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Name:</label>
                    <input
                      type="text"
                      name="customerName"
                      className="form-control"
                      value={form.customerName}
                      onChange={handleFormChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>Customer ID:</label>
                    <input
                      type="text"
                      name="customerId"
                      className="form-control"
                      value={form.customerId}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Phone:</label>
                    <input
                      type="text"
                      name="customerPhone"
                      className="form-control"
                      value={form.customerPhone}
                      onChange={handleFormChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>Bill No:</label>
                    <div className="input-group">
                      <div className="input-group-prepend">
                        <span className="input-group-text">
                          {form.billPrefix}
                        </span>
                      </div>
                      <input
                        type="text"
                        name="billNoSuffix"
                        className="form-control"
                        value={form.billNoSuffix}
                        onChange={handleFormChange}
                        placeholder="001"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-6">
                    <label>Date:</label>
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      value={form.date}
                      onChange={handleFormChange}
                    />
                  </div>
                  <div className="form-group col-md-6">
                    <label>Mode of Payment:</label>
                    <input
                      type="text"
                      name="paymentMode"
                      className="form-control"
                      value={form.paymentMode}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <h5 className="text-center">Products / Services</h5>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Rate</th>
                        <th>Quantity</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((itm, idx) => (
                        <tr key={idx}>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={itm.service}
                              onChange={(e) =>
                                handleItemChange(idx, "service", e.target.value)
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="0.01"
                              className="form-control"
                              value={itm.rate}
                              onChange={(e) =>
                                handleItemChange(idx, "rate", e.target.value)
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              min={1}
                              className="form-control"
                              value={itm.quantity}
                              onChange={(e) =>
                                handleItemChange(
                                  idx,
                                  "quantity",
                                  e.target.value
                                )
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={itm.price}
                              readOnly
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-success mb-3"
                  onClick={addRow}
                >
                  Add Row
                </button>

                <div className="text-right">
                  <strong>Grand Total: ₹{grandTotal}</strong>
                </div>
                <div className="mt-4 text-center">
                  <p>
                    Thank you for your business,
                    <br />
                    For DGInfo.tech
                  </p>
                  <small>
                    This is an auto system-generated bill; signature not
                    required.
                  </small>
                </div>
              </form>
            </div>
            <div className="mt-4 text-center">
              <button
                type="button"
                className="btn btn-primary mr-2"
                onClick={saveBill}
              >
                Save & Print
              </button>
              <button
                type="button"
                className="btn btn-warning"
                onClick={resetForm}
              >
                Reset
              </button>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}

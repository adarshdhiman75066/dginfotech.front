import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import LoginPage from "../pages/admin/login";
import Dashboard from "../pages/admin/Dashboard";
import ForbiddenPage from "../pages/redirectional/403";
import NotFoundPage from "../pages/redirectional/404"; // <-- Create this

import Blogs from "../pages/admin/blogs";
import BillingSystem from "../pages/admin/billingsystem";
import LetterheadManagement from "../pages/admin/letterhead";
import EnquiryManagement from "../pages/admin/enquiries";
import QuickContact from "../pages/admin/quickcontact";
import ActiveClients from "../pages/admin/activeclients";
import BillingLander from "../pages/admin/billlander";
import AddBill from "../pages/admin/addbill";

// Auth check function
const isAuthenticated = async () => {
  const email = localStorage.getItem("admin_email");
  const session_id = localStorage.getItem("admin_session_id");

  if (!email || !session_id) return false;

  try {
    const response = await fetch("https://host-dginfotech-back.onrender.com/validate-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, session_id }),
    });

    if (response.ok) {
      const result = await response.json();
      return result.status === "valid";
    }
  } catch (err) {
    console.error("Session validation error:", err);
  }
  return false;
};

// Protected route wrapper
function ProtectedRoute({ element: Component }) {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    isAuthenticated().then(setAuth);
  }, []);

  if (auth === null) return <div>Loading...</div>;
  return auth ? <Component /> : <ForbiddenPage />;
}

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/ws-admin/login" replace />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="dashboard" element={<ProtectedRoute element={Dashboard} />} />
      <Route path="blogs" element={<ProtectedRoute element={Blogs} />} />
      <Route path="billing-system" element={<ProtectedRoute element={BillingLander} />} />
      <Route path="billing-system/manage" element={<ProtectedRoute element={BillingSystem} />} />
      <Route path="billing-system/add" element={<ProtectedRoute element={AddBill} />} />
      <Route path="letterhead-management" element={<ProtectedRoute element={LetterheadManagement} />} />
      <Route path="enquiry-management" element={<ProtectedRoute element={EnquiryManagement} />} />
      <Route path="quick-contact" element={<ProtectedRoute element={QuickContact} />} />
      <Route path="active-clients" element={<ProtectedRoute element={ActiveClients} />} />

      {/* 403 route for direct access */}
      <Route path="403" element={<ForbiddenPage />} />

      {/* Catch-all route for 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

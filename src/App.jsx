import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import PublicRoutes from "./routes/publicroutes";
import AdminRoutes from "./routes/adminroutes";
import WhatsappButton from "./components/WhatsappButton";

import "./App.css";

// Reinstated ScrollToTop logic
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
};

// Component to conditionally render WhatsApp button
const ConditionalWhatsapp = () => {
  const location = useLocation();

  // Exact public paths for WhatsApp button
  const allowedPaths = [
    "/", "/about", "/services", "/portfolio",
    "/products", "/blogs", "/contact"
  ];

  // Support dynamic routes
  const isDynamicMatch =
    location.pathname.startsWith("/services/") ||
    location.pathname.startsWith("/blogs/");

  const showWhatsapp =
    allowedPaths.includes(location.pathname) || isDynamicMatch;

  return showWhatsapp ? <WhatsappButton /> : null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ConditionalWhatsapp /> {/* Conditionally render the button only on public pages */}
      <Routes>
        {/* Public Routes */}
        <Route path="/*" element={<PublicRoutes />} />

        {/* Admin Routes */}
        <Route path="/login" element={<Navigate to="/ws-admin/" replace />} />
        <Route path="/ws-admin/*" element={<AdminRoutes />} />
      </Routes>
    </Router>
  );
}

export default App;

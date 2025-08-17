import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";

const ForbiddenPage = () => {
  const handleLoginClick = () => {
    localStorage.clear(); // clears all localStorage
    // optionally, you can redirect manually if needed:
    // window.location.href = "/ws-admin/login";
  };

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        backgroundColor: "#f8f9fa",
        textAlign: "center",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1 style={{ fontSize: "5rem", fontWeight: "bold", color: "#008ab3" }}>
        403
      </h1>
      <p style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
        Access Forbidden!
      </p>
      <p>You are not authorized to view this page.</p>
      <a
        href="/ws-admin/login"
        className="btn"
        style={{ backgroundColor: "#008ab3", color: "white" }}
        onClick={handleLoginClick}
      >
        Please Login
      </a>
    </div>
  );
};

export default ForbiddenPage;

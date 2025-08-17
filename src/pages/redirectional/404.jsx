import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";

const NotFoundPage = () => {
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
        404
      </h1>
      <p style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
        Not Found!
      </p>
      <p>The page you are looking for does not exist.</p>
      <a href="/" className="btn" style={{ backgroundColor: "#008ab3", color: "white" }}>
        Go to Homepage
      </a>
    </div>
  );
};

export default  NotFoundPage;

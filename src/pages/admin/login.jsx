import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function LoginPage() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

    useEffect(() => {
    const isLoggedIn = localStorage.getItem("admin_email");
    if (isLoggedIn) {
      navigate("/ws-admin/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setLoginData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // Show spinner

    try {
      const response = await fetch("https://host-dginfotech-back.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (data.status === "success") {
        alert(`Welcome, ${data.name}!`);
        localStorage.setItem("admin_email", data.name);
        localStorage.setItem("admin_session_id", data.session_id);
        navigate("/ws-admin/dashboard");
      } else {
        alert(data.message || "Invalid login credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Failed to connect to server. Please try again.");
    } finally {
      setLoading(false); // Hide spinner
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-light">
      <Navbar className="bg-body-tertiary">
        <Container className="d-flex flex-column align-items-center justify-content-center py-3">
          <Navbar.Brand className="text-center">
            <img
              alt="logo"
              src="/assets/img/logo.png"
              height={120}
              className="d-inline-block align-top mb-2"
            />
            <h3 className="m-0">Company Internal - Admin Login Page</h3>
          </Navbar.Brand>
        </Container>
      </Navbar>

      <div
        className="card shadow p-4"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your Email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 position-relative">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              required
            />
            <i
              className={`bi ${
                showPassword ? "bi-eye-slash" : "bi-eye"
              } position-absolute`}
              onClick={() => setShowPassword(!showPassword)}
              style={{
                top: "38px",
                right: "10px",
                cursor: "pointer",
                zIndex: 10,
              }}
              title={showPassword ? "Hide Password" : "Show Password"}
            ></i>
          </Form.Group>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <Form.Check type="checkbox" label="Remember me" id="remember" />
            <Button
              variant="primary"
              type="submit"
              size="sm"
              className="px-4"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </div>
        </Form>
        <a href="/">
          <i className="bi bi-house-door-fill me-2"></i>
          Home
        </a>
      </div>
    </div>
  );
}

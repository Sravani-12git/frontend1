// src/pages/Signup.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      const response = await axios.post("http://127.0.0.1:8000/signup", {
        first_name: firstName,   // ✅ snake_case as expected by FastAPI
        last_name: lastName,     // ✅
        email,
        password
      });
      alert(response.data.message || "Signup successful! Please login.");
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      let errorMsg = "Signup failed. Please try again.";
      if (error.response) {
        // FastAPI returns detail message
        errorMsg = error.response.data.detail || 
                   JSON.stringify(error.response.data);
      } else if (error.request) {
        errorMsg = "No response from server. Is backend running?";
      } else {
        errorMsg = error.message;
      }
      setError(errorMsg);
      alert(errorMsg);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1 className="signup-title">Student Management</h1>
        <p className="signup-subtitle">Create your account to get started</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSignup}>
          <div className="name-row">
            <input
              type="text"
              className="signup-input"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              className="signup-input"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
          <input
            type="email"
            className="signup-input"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="signup-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="signup-button">
            Sign Up
          </button>
        </form>
        <p className="login-text">
          Already have an account?
          <Link to="/login" className="login-link">Login</Link>
        </p>
      </div>
    </div>
  );
}
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function SignUp() {
  const { handleUsers } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password)
      return alert("Email and password are required!");
    handleUsers(formData);
    localStorage.setItem("formData", JSON.stringify(formData));
    alert("Sign-up successful!");
    navigate("/account");
  };

  return (
    <div className="container">
      <div className="input-container">
        <h1 className="heading">Create Account</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="login-btn">
            Sign Up
          </button>
        </form>
        <p className="link-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/signIn")}>Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default SignUp;

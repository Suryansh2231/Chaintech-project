import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function SignIn() {
  const { users, login } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const foundUser = users.find(
      (user) =>
        user.email === credentials.email &&
        user.password === credentials.password
    );
    if (foundUser) {
      login(foundUser);
      alert("Login successful!");
      navigate("/account");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="container">
      <div className="input-container">
        <h1 className="heading">Sign In</h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={credentials.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>
        <p className="link-text">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default SignIn;

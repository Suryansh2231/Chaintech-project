import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import ProfilePhotoUpload from "./ProfilePhotoUpload";

function Account() {
  const navigate = useNavigate();
  const { logout, login, users, setFormData } = useAuth();
  const [userData, setUserData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState({});

  useEffect(() => {
    const storedUser = localStorage.getItem("formData");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserData(parsed);
      setEditedData(parsed);
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/signIn");
  };

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData({ ...editedData, [name]: value });
  };

  const handleSave = () => {
    const updatedUsers = users.map((user) =>
      user.email === editedData.email ? editedData : user
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("formData", JSON.stringify(editedData));
    setUserData(editedData);
    setFormData(editedData);
    login(editedData);
    setEditMode(false);
    alert("Account updated successfully!");
  };

  if (!userData) return <p>Loading account...</p>;

  return (
    <div className="container">
      <div className="input-container">
        <h1 className="heading">Your Account</h1>
        <ProfilePhotoUpload />
        {!editMode ? (
          <>
            <div className="account-detail">
              <h2>{userData.fullName}</h2>
              <p>{userData.email}</p>
              <p>{userData.phoneNumber}</p>
            </div>
            <button onClick={handleEditToggle} className="login-btn">
              Edit Profile
            </button>
            <button
              onClick={handleLogout}
              className="login-btn"
              style={{ backgroundColor: "#ff4c4c" }}
            >
              Logout
            </button>
          </>
        ) : (
          <div className="edit-form">
            <input
              name="fullName"
              value={editedData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
            />
            <input
              name="phoneNumber"
              value={editedData.phoneNumber}
              onChange={handleChange}
              placeholder="Phone Number"
            />
            <input
              name="password"
              value={editedData.password}
              onChange={handleChange}
              placeholder="Password"
            />
            <button onClick={handleSave} className="login-btn">
              Save
            </button>
            <button
              onClick={handleEditToggle}
              className="login-btn"
              style={{ backgroundColor: "gray" }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Account;

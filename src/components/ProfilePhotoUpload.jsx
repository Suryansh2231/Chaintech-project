import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext"; 


function ProfilePhotoUpload() {
  const { currentUser } = useAuth(); // currentUser contains email/uid of logged-in user
  const userKey = currentUser?.email || "guest"; // unique key for each user
  const storageKey = `profilePhoto_${userKey}`;

  const [photo, setPhoto] = useState(localStorage.getItem(storageKey));

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
        localStorage.setItem(storageKey, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const savedPhoto = localStorage.getItem(storageKey);
    if (savedPhoto) setPhoto(savedPhoto);
  }, [storageKey]);

  return (
    <div className="profile-photo">
      {photo ? (
        <img src={photo} alt="Profile" />
      ) : (
        <div className="placeholder">No Photo</div>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoChange}
        className="file-input"
      />
    </div>
  );
}

export default ProfilePhotoUpload;

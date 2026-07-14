import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { UserContext } from "../context/UserContext";
import { emptyProfile, normalizeProfile, saveStoredProfile } from "../utils/profileStorage";
import "./Profile.css";

import WebcamCapture from "../components/WebcamCapture";
import ImageCropper from "../components/ImageCropper";
import { useDropzone } from "react-dropzone";
import {
  Camera,
  ImagePlus,
  MonitorUp,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

const DEFAULT_AVATAR =
  "data:image/svg+xml,%3Csvg width='240' height='240' viewBox='0 0 240 240' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='240' height='240' rx='120' fill='%23E7EEF8'/%3E%3Ccircle cx='120' cy='91' r='42' fill='%2390A4BD'/%3E%3Cpath d='M48 204C55.5 164.5 84.5 143 120 143C155.5 143 184.5 164.5 192 204' fill='%2390A4BD'/%3E%3C/svg%3E";

function Profile() {
  const { user, updateUser } = useContext(UserContext);

  const [showPopup, setShowPopup] = useState(false);
  const [showWebcam, setShowWebcam] = useState(false);
  const [cropImage, setCropImage] = useState("");
  const [toast, setToast] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  const fileInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [form, setForm] = useState(normalizeProfile(user || emptyProfile));

  const [image, setImage] = useState(user?.image || "");

  const displayImage = image || DEFAULT_AVATAR;

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        const loadedUser = normalizeProfile(parsedUser);

        setForm(loadedUser);
        setImage(loadedUser.image || "");
        updateUser(loadedUser);
      } catch (error) {
        console.error("Failed to load saved user:", error);
      }
    } else if (user) {
      const loadedUser = normalizeProfile(user);
      setForm(loadedUser);
      setImage(loadedUser.image || "");
    }
  }, [updateUser, user]);

  const showSuccessToast = () => {
    setToast("Profile Updated Successfully");

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setIsDirty(true);
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePrivacyChange = (name) => {
    setIsDirty(true);
    setForm((prev) => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [name]: !prev.privacy[name],
      },
    }));
  };

  const readFileForCrop = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setCropImage(reader.result);
      setShowWebcam(false);
    };

    reader.readAsDataURL(file);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    readFileForCrop(file);
    e.target.value = "";
  };

  const onDrop = useCallback((acceptedFiles) => {
    readFileForCrop(acceptedFiles?.[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpg", ".jpeg", ".png", ".webp"],
    },
    multiple: false,
    noClick: true,
  });

  const handleCropSave = (croppedImage) => {
    setImage(croppedImage);
    setForm((prev) => ({
      ...prev,
      image: croppedImage,
    }));

    setCropImage("");
    setShowWebcam(false);
    setShowPopup(false);
  };

  const handleCapture = (capturedImage) => {
    setCropImage(capturedImage);
    setShowWebcam(false);
  };

  const removePhoto = () => {
    setImage("");
    setForm((prev) => ({
      ...prev,
      image: "",
    }));
    setCropImage("");
    setShowWebcam(false);
  };

  const saveProfileData = () => {
    const updatedUser = normalizeProfile({
      ...form,
      image: image || "",
    });

    setForm(updatedUser);
    setIsDirty(false);
    updateUser(updatedUser);
    saveStoredProfile(updatedUser, user?.uid || "default");
    showSuccessToast();

    return updatedUser;
  };

  const saveProfile = (e) => {
    e.preventDefault();
    saveProfileData();
  };

  const savePopupPhoto = () => {
    saveProfileData();
    setShowPopup(false);
    setShowWebcam(false);
    setCropImage("");
  };

  const closePopup = () => {
    setShowPopup(false);
    setShowWebcam(false);
    setCropImage("");
  };

  return (
    <div className="profile-page">
      {toast && (
        <div className="profile-toast" role="status">
          {toast}
        </div>
      )}

      <div className="profile-card">
        <div className="profile-header">
          <div>
            <p className="profile-eyebrow">Account settings</p>
            <h1>My Profile</h1>
            <p className="profile-subtitle">
              Your professional identity, saved once and reused across the platform.
            </p>
          </div>

          <button
            type="button"
            className="header-img"
            onClick={() => setShowPopup(true)}
            aria-label="Edit profile photo"
          >
            <img src={displayImage} alt="Profile" />
            <span className="camera-badge">
              <Camera size={18} />
            </span>
          </button>
        </div>

        <div className="profile-overview-grid">
          <div className="overview-card highlight-card">
            <div className="overview-icon">
              <Sparkles size={18} />
            </div>
            <div>
              <strong>{form.fullName || "Your name"}</strong>
              <p>{form.profession || form.branch || "Professional profile"}</p>
            </div>
          </div>

          <div className="overview-card">
            <strong>{form.location || "Location not set"}</strong>
            <p>Current location</p>
          </div>

          <div className="overview-card">
            <strong>{form.privacy?.profileVisible ? "Visible" : "Private"}</strong>
            <p>Profile visibility</p>
          </div>
        </div>

        <form className="profile-form" onSubmit={saveProfile}>
          <input
            name="fullName"
            placeholder="Full Name"
            value={form.fullName || ""}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email || ""}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone || ""}
            onChange={handleChange}
          />

          <input
            name="college"
            placeholder="College Name"
            value={form.college || ""}
            onChange={handleChange}
          />

          <input
            name="branch"
            placeholder="Branch"
            value={form.branch || ""}
            onChange={handleChange}
          />

          <input
            name="profession"
            placeholder="Profession"
            value={form.profession || ""}
            onChange={handleChange}
          />

          <input
            name="location"
            placeholder="Location"
            value={form.location || ""}
            onChange={handleChange}
          />

          <textarea
            name="bio"
            placeholder="Short bio"
            value={form.bio || ""}
            onChange={handleChange}
          />

          <div className="privacy-card">
            <div className="privacy-header">
              <ShieldCheck size={18} />
              <h3>Privacy & visibility</h3>
            </div>

            {[
              { key: "profileVisible", label: "Show profile publicly" },
              { key: "showEmail", label: "Show email on profile" },
              { key: "showPhone", label: "Show phone on profile" },
              { key: "allowMessages", label: "Allow direct messages" },
            ].map((option) => (
              <label className="privacy-option" key={option.key}>
                <span>{option.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(form.privacy?.[option.key])}
                  onChange={() => handlePrivacyChange(option.key)}
                />
              </label>
            ))}
          </div>

          <div className="profile-actions">
            {isDirty ? (
              <button type="submit" className="primary-btn profile-save-btn">
                <Save size={18} />
                Save Profile
              </button>
            ) : (
              <button type="button" className="primary-btn profile-save-btn" onClick={() => setIsDirty(true)}>
                <Save size={18} />
                Edit Profile
              </button>
            )}
          </div>
        </form>
      </div>

      {showPopup && (
        <div className="popup-overlay" role="dialog" aria-modal="true">
          <div className="popup">
            <button
              type="button"
              className="close-btn"
              onClick={closePopup}
              aria-label="Close popup"
            >
              <X size={22} />
            </button>

            {!cropImage && !showWebcam && (
              <div className="popup-content">
                <div className="popup-heading">
                  <h3>Edit Profile Photo</h3>
                </div>

                <div className="popup-preview-wrap">
                  <img src={displayImage} alt="Profile" className="popup-image" />
                  <button
                    type="button"
                    className="preview-camera"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Upload profile photo"
                  >
                    <Camera size={20} />
                  </button>
                </div>

                <div
                  {...getRootProps({
                    className: isDragActive
                      ? "dropzone upload-active"
                      : "dropzone",
                  })}
                >
                  <input {...getInputProps()} />
                  <UploadCloud size={36} />
                  <h4>{isDragActive ? "Drop image here" : "Drag & Drop"}</h4>
                  <p>Upload JPG, PNG, JPEG, or WEBP image</p>
                </div>

                <input
                  ref={fileInputRef}
                  className="hidden-file-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                />

                <div className="popup-main-actions">
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImagePlus size={18} />
                    Upload Image
                  </button>

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => setShowWebcam(true)}
                  >
                    <MonitorUp size={18} />
                    Capture from Webcam
                  </button>

                  <button type="button" className="danger-btn" onClick={removePhoto}>
                    <Trash2 size={18} />
                    Remove Photo
                  </button>
                </div>

                <div className="popup-footer">
                  <button type="button" className="ghost-btn" onClick={closePopup}>
                    Cancel
                  </button>

                  <button type="button" className="primary-btn" onClick={savePopupPhoto}>
                    <Save size={18} />
                    Save
                  </button>
                </div>
              </div>
            )}

            {showWebcam && !cropImage && (
              <WebcamCapture
                onCapture={handleCapture}
                onCancel={() => setShowWebcam(false)}
              />
            )}

            {cropImage && (
              <ImageCropper
                image={cropImage}
                onSave={handleCropSave}
                onCancel={() => setCropImage("")}
              />
            )}
          </div>
        </div>
      )}

      <div className="stats">
        <div className="stat-card">
          <h2>12</h2>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h2>5</h2>
          <p>Wishlist</p>
        </div>

        <div className="stat-card">
          <h2>8</h2>
          <p>Reviews</p>
        </div>

        <div className="stat-card">
          <h2>2</h2>
          <p>Support Tickets</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
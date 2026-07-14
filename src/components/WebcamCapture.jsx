import React, { useRef } from "react";
import Webcam from "react-webcam";

function WebcamCapture({ onCapture, onClose }) {
  const webcamRef = useRef(null);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    if (imageSrc) {
      onCapture(imageSrc);
      onClose();
    }
  };

  const videoConstraints = {
    width: 400,
    height: 400,
    facingMode: "user",
  };

  return (
    <div className="webcam-overlay">
      <div className="webcam-box">

        <h2>Capture Profile Photo</h2>

        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/png"
          videoConstraints={videoConstraints}
          className="webcam-video"
        />

        <div className="webcam-buttons">
          <button
            className="capture-btn"
            onClick={capture}
          >
            📸 Capture
          </button>

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default WebcamCapture;
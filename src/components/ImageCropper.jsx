import { useCallback, useState } from "react";
import Cropper from "react-easy-crop";
import { Save, X } from "lucide-react";
import getCroppedImg from "../utils/cropImage";

function ImageCropper({ image, onSave, onCancel }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const saveCroppedImage = async () => {
    if (!croppedAreaPixels || isSaving) return;

    try {
      setIsSaving(true);
      const croppedImage = await getCroppedImg(image, croppedAreaPixels, rotation);
      onSave(croppedImage);
    } catch (error) {
      console.error("Failed to crop image:", error);
      setIsSaving(false);
    }
  };

  return (
    <div className="cropper-panel">
      <div className="cropper-heading">
        <h3>Edit Profile Photo</h3>
      </div>

      <div className="cropper-area">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          rotation={rotation}
          aspect={1}
          cropShape="round"
          showGrid={false}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onRotationChange={setRotation}
          onCropComplete={onCropComplete}
        />
      </div>

      <div className="crop-controls">
        <div className="crop-control">
          <label>
            Zoom Slider
            <span>{zoom.toFixed(1)}x</span>
          </label>
          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
          />
        </div>

        <div className="crop-control">
          <label>
            Rotate Slider
            <span>{rotation} deg</span>
          </label>
          <input
            type="range"
            min="0"
            max="360"
            step="1"
            value={rotation}
            onChange={(e) => setRotation(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="cropper-actions">
        <button type="button" className="ghost-btn" onClick={onCancel}>
          <X size={18} />
          Cancel
        </button>

        <button
          type="button"
          className="primary-btn"
          onClick={saveCroppedImage}
          disabled={isSaving}
        >
          <Save size={18} />
          {isSaving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}

export default ImageCropper;
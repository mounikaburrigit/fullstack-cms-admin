import { useState } from "react";
import axios from "axios";

const MediaUpload = () => {
  const [image, setImage] = useState(null);

  const handleUpload = async () => {
    if (!image) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/media/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Image uploaded successfully!");

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button
        onClick={handleUpload}
        className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
      >
        Upload
      </button>
    </div>
  );
};

export default MediaUpload;
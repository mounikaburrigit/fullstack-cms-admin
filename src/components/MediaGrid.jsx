import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

const MediaGrid = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/media"
      );

      setImages(res.data.media);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete image?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/media/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchImages();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((image) => (
        <div
          key={image._id}
          className="bg-white rounded-xl shadow overflow-hidden"
        >
          <img
            src={`http://localhost:5000/${image.path}`}
            alt=""
            className="h-52 w-full object-cover"
          />

          <button
            onClick={() => handleDelete(image._id)}
            className="w-full py-3 text-red-600 hover:bg-red-50"
          >
            <FaTrash className="mx-auto" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default MediaGrid;
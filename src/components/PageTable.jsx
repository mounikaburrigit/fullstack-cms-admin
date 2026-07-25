import { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const PageTable = () => {
  const [pages, setPages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPages();
  }, []);

  const fetchPages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/pages");
      setPages(res.data.pages);
    } catch (error) {
      console.error("Error fetching pages:", error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this page?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/pages/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Page deleted successfully!");

      fetchPages();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3">Title</th>
            <th className="text-left">Slug</th>
            <th className="text-left">Blocks</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {pages.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-6 text-gray-500">
                No Pages Found
              </td>
            </tr>
          ) : (
            pages.map((page) => (
              <tr key={page._id} className="border-b hover:bg-gray-50">
                <td className="py-4">{page.title}</td>
                <td>{page.slug}</td>
                <td>{page.blocks?.length || 0}</td>

                <td className="flex justify-center gap-4 py-4">
                  <button
                    onClick={() => navigate(`/edit-page/${page._id}`)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(page._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PageTable;
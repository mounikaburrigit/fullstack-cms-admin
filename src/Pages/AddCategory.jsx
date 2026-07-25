import axios from "axios";
import { useNavigate } from "react-router-dom";

import Layout from "../components/Layout";
import CategoryForm from "../components/CategoryForm";

const AddCategory = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    console.log(formData);
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/categories",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Category created successfully!");

      navigate("/categories");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to create category");
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Add Category</h1>
        <p className="text-gray-500">
          Create a new category.
        </p>
      </div>

      <CategoryForm onSubmit={handleSubmit} />
    </Layout>
  );
};

export default AddCategory;
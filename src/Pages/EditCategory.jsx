import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import Layout from "../components/Layout";
import CategoryForm from "../components/CategoryForm";

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState(null);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");

      const currentCategory = res.data.categories.find(
        (item) => item._id === id
      );

      if (currentCategory) {
        setCategory({
          name: currentCategory.name,
          slug: currentCategory.slug,
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/categories/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Category updated successfully!");

      navigate("/categories");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Update failed");
    }
  };

  if (!category) {
    return (
      <Layout>
        <p>Loading...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Edit Category</h1>
      </div>

      <CategoryForm
        initialData={category}
        onSubmit={handleUpdate}
      />
    </Layout>
  );
};

export default EditCategory;
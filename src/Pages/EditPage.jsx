import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Layout from "../components/Layout";
import PageForm from "../components/PageForm";

const EditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [page, setPage] = useState(null);

  useEffect(() => {
    fetchPage();
  }, []);

  const fetchPage = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/pages");

      const currentPage = res.data.pages.find(
        (item) => item._id === id
      );

      if (currentPage) {
        setPage({
          title: currentPage.title,
          slug: currentPage.slug,
          blockType: currentPage.blocks[0]?.type || "paragraph",
          content: currentPage.blocks[0]?.content || "",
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
        `http://localhost:5000/api/pages/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Page updated successfully!");

      navigate("/pages");
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  if (!page)
    return (
      <Layout>
        <p>Loading...</p>
      </Layout>
    );

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Page
      </h1>

      <PageForm
        initialData={page}
        onSubmit={handleUpdate}
      />
    </Layout>
  );
};

export default EditPage;
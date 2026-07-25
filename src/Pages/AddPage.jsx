import axios from "axios";
import Layout from "../components/Layout";
import PageForm from "../components/PageForm";
import { useNavigate } from "react-router-dom";

const AddPage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
     console.log(formData);
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/pages",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Page created successfully!");

      console.log(response.data);

      navigate("/pages");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message || "Failed to create page"
      );
    }
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Add New Page
        </h1>

        <p className="text-gray-500 mt-2">
          Create a new page for your website.
        </p>
      </div>

      <PageForm onSubmit={handleSubmit} />
    </Layout>
  );
};

export default AddPage;
import Layout from "../components/Layout";
import CategoryTable from "../components/CategoryTable";
import { Link } from "react-router-dom";

const Categories = () => {
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-gray-500">
            Manage your website categories.
          </p>
        </div>

        <Link
          to="/add-category"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          + Add Category
        </Link>
      </div>

      <CategoryTable />
    </Layout>
  );
};

export default Categories;
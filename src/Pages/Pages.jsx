import Layout from "../components/Layout";
import PageTable from "../components/PageTable";

const Pages = () => {
  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Pages
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your website pages.
          </p>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
          + Add Page
        </button>
      </div>

      <PageTable />
    </Layout>
  );
};

export default Pages;
import Layout from "../components/Layout";
import MediaUpload from "../components/MediaUpload";
import MediaGrid from "../components/MediaGrid";

const Media = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Media Library</h1>
        <p className="text-gray-500">
          Upload and manage your images.
        </p>
      </div>

      <MediaUpload />

      <div className="mt-8">
        <MediaGrid />
      </div>
    </Layout>
  );
};

export default Media;
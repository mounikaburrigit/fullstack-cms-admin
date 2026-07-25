import { useEffect, useState } from "react";

const PageForm = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    blockType: "paragraph",
    content: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      title: formData.title,
      slug: formData.slug,
      blocks: [
        {
          type: formData.blockType,
          content: formData.content,
        },
      ],
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow space-y-5"
    >
      <div>
        <label className="block mb-2 font-medium">Title</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Slug</label>

        <input
          type="text"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Block Type</label>

        <select
          name="blockType"
          value={formData.blockType}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        >
          <option value="heading">Heading</option>
          <option value="paragraph">Paragraph</option>
          <option value="list">List</option>
          <option value="image">Image</option>
          <option value="table">Table</option>
          <option value="equation">Equation</option>
        </select>
      </div>

      <div>
        <label className="block mb-2 font-medium">Content</label>

        <textarea
          rows="6"
          name="content"
          value={formData.content}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Save Page
      </button>
    </form>
  );
};

export default PageForm;
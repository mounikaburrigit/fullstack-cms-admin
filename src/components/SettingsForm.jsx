import { useEffect, useState } from "react";
import axios from "axios";

const SettingsForm = () => {
  const [formData, setFormData] = useState({
    siteName: "",
    email: "",
    phone: "",
    address: "",
    footerText: "",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/settings"
    );

    setFormData(res.data.settings);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await axios.put(
      "http://localhost:5000/api/settings",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Settings Updated Successfully");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <input
        type="text"
        name="siteName"
        placeholder="Website Name"
        value={formData.siteName}
        onChange={handleChange}
        className="w-full border rounded p-3"
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full border rounded p-3"
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        className="w-full border rounded p-3"
      />

      <textarea
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        className="w-full border rounded p-3"
      />

      <textarea
        name="footerText"
        placeholder="Footer Text"
        value={formData.footerText}
        onChange={handleChange}
        className="w-full border rounded p-3"
      />

      <button
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        Save Settings
      </button>

    </form>
  );
};

export default SettingsForm;
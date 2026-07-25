import Layout from "../components/Layout";
import { useState, useEffect } from "react";
import API from "../services/api";

const Settings = () => {
  const [settings, setSettings] = useState({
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
    try {
      const res = await API.get("/settings");

      if (res.data.settings) {
        setSettings(res.data.settings);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const res = await API.put("/settings", settings, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Settings saved successfully!");
    console.log(res.data);
  } catch (error) {
    console.error(error);
    alert(
      error.response?.data?.message || "Failed to save settings"
    );
  }
};

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800">
          Settings
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your website settings.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-6 space-y-6"
      >
        <div>
          <label className="block mb-2 font-medium">
            Website Name
          </label>

          <input
            type="text"
            name="siteName"
            value={settings.siteName}
            onChange={handleChange}
            placeholder="My CMS Website"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
            placeholder="admin@example.com"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Phone
          </label>

          <input
            type="text"
            name="phone"
            value={settings.phone}
            onChange={handleChange}
            placeholder="+91 9876543210"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Address
          </label>

          <textarea
            name="address"
            rows="3"
            value={settings.address}
            onChange={handleChange}
            placeholder="Hyderabad, Telangana"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Footer Text
          </label>

          <textarea
            name="footerText"
            rows="3"
            value={settings.footerText}
            onChange={handleChange}
            placeholder="© 2026 CMS Pro. All Rights Reserved."
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Save Settings
        </button>
      </form>
    </Layout>
  );
};

export default Settings;
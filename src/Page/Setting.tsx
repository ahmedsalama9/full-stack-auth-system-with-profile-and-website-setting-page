import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../Components/Sidebar";

interface UserSettings {
  name: string;
  email: string;
  slug: string;
  avatar?: File | null;
  description: string;
}

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings>({
    name: "",
    email: "",
    slug: "",
    avatar: null,
    description: "",
  });

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const API_URL = "http://localhost:8000/api/v1/settings";

  // Fetch existing settings
  useEffect(() => {
    const fetchSettings = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data) {
          setSettings({
            name: res.data.data.name || "",
            email: res.data.data.email || "",
            slug: res.data.data.slug || "",
            avatar: null,
            description: res.data.data.desc || "",
          });
          setAvatarPreview(res.data.data.avatar_url || null);
        }
      } catch (err) {
        console.error("Error fetching settings:", err);
        setMessage({ type: "error", text: "Failed to fetch settings." });
      }
    };
    fetchSettings();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSettings({ ...settings, avatar: file });

      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("name", settings.name);
    formData.append("email", settings.email);
    formData.append("slug", settings.slug);
    formData.append("desc", settings.description);
    if (settings.avatar) {
      formData.append("avatar", settings.avatar);
    }

    try {
      const res = await axios.post(API_URL, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage({
        type: "success",
        text: res.data.message || "Settings saved successfully!",
      });
      // Keep inputs as current values (do nothing)
      // Optionally refresh avatar from server
      if (res.data.data.avatar) {
        setAvatarPreview(
          `http://localhost:8000/storage/${res.data.data.avatar}`,
        );
        setSettings({ ...settings, avatar: null }); // reset file input
      }
    } catch (err: any) {
      console.error(err.response?.data || err);
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to save settings",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSettings({
      name: "",
      email: "",
      slug: "",
      avatar: null,
      description: "",
    });
    setAvatarPreview(null);
    setMessage(null);
  };

  return (
    <div className="min-h-screen bg-[#061E29] flex flex-row gap-5 justify-center items-start p-8">
      <Sidebar />
      <div className="bg-[#0C2A3F] w-full max-w-3xl rounded-2xl shadow-lg p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-white mb-4">Settings</h1>

        {/* Avatar Upload */}
        <div className="flex flex-col items-center gap-4">
          <img
            src={avatarPreview || "/default-avatar.png"}
            alt="Avatar"
            className="w-32 h-32 rounded-full border-2 border-white/30 object-cover"
          />
          <label className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded cursor-pointer transition">
            Upload Avatar
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </label>
        </div>

        {/* Settings Form */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-white/80 font-medium">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-[#061E29] border border-white/20 text-white focus:outline-none focus:border-blue-500 transition"
              value={settings.name}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label className="text-white/80 font-medium">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-[#061E29] border border-white/20 text-white focus:outline-none focus:border-blue-500 transition"
              value={settings.email}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label className="text-white/80 font-medium">Slug</label>
            <input
              type="text"
              name="slug"
              placeholder="Enter your profile slug"
              className="w-full p-3 rounded-lg bg-[#061E29] border border-white/20 text-white focus:outline-none focus:border-blue-500 transition"
              value={settings.slug}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label className="text-white/80 font-medium">Description</label>
            <textarea
              name="description"
              placeholder="Enter a description about yourself"
              className="w-full p-3 rounded-lg bg-[#061E29] border border-white/20 text-white focus:outline-none focus:border-blue-500 transition resize-none"
              rows={4}
              value={settings.description}
              onChange={handleInputChange}
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-2 mt-4">
            <div className="flex gap-4">
              <button
                onClick={handleSave}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded transition disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                onClick={handleClear}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded transition"
              >
                Clear
              </button>
            </div>

            {/* Message */}
            {message && (
              <div
                className={`mt-2 p-2 rounded ${
                  message.type === "success"
                    ? "bg-green-600 text-white"
                    : "bg-red-600 text-white"
                }`}
              >
                {message.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

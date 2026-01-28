import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../Components/Sidebar";

interface ProfileForm {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

const Profile: React.FC = () => {
  const token = localStorage.getItem("token");

  const [form, setForm] = useState<ProfileForm>({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/v1/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setForm((prev) => ({
          ...prev,
          name: res.data.data.name,
          email: res.data.data.email,
        }));
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setMessage("");

    try {
      await axios.put("http://localhost:8000/api/v1/profile", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Profile updated successfully");

      // Clear password fields after save
      setForm({
        ...form,
        password: "",
        password_confirmation: "",
      });
    } catch (err: any) {
      console.error(err.response?.data || err);
      setMessage("updating failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#061E29] flex gap-6 p-8">
      <Sidebar />

      <div className="bg-[#0C2A3F] w-full max-w-3xl rounded-xl p-8">
        <h1 className="text-3xl font-bold text-white mb-6">Profile</h1>

        {/* Profile Info */}
        <div className="space-y-4 mb-8">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full p-3 rounded bg-[#061E29] text-white"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 rounded bg-[#061E29] text-white"
          />
        </div>

        {/* Change Password */}
        <div className="border-t border-white/20 pt-6 space-y-4">
          <h2 className="text-xl font-semibold text-white">Change Password</h2>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="New Password"
            className="w-full p-3 rounded bg-[#061E29] text-white"
          />

          <input
            type="password"
            name="password_confirmation"
            value={form.password_confirmation}
            onChange={handleChange}
            placeholder="Confirm New Password"
            className="w-full p-3 rounded bg-[#061E29] text-white"
          />
        </div>

        {message && (
          <p className="mt-4 text-sm bg-green-400/30 p-2 rounded text-white">
            {message}
          </p>
        )}

        {/* Save */}
        <button
          onClick={handleSave}
          className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded font-semibold"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default Profile;

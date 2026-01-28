import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="w-64 bg-[#0C2A3F] p-6 flex flex-col gap-6">
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <Link to="/profile" className="hover:text-[#1D546D]">Profile</Link>
      <Link to="/settings" className="hover:text-[#1D546D]">Settings</Link>
      <button onClick={handleLogout} className="mt-auto bg-[#5F9598] py-2 rounded text-[20px]">
        Logout
      </button>
    </div>
  );
};

export default Sidebar;

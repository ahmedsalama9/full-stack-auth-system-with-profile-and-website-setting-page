import React from "react";
import Sidebar from "../Components/Sidebar";


const Dashboard: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-[#061E29] text-white">
      <Sidebar/>
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-4">Welcomw!</h1>
        <p>This is your dashboard.</p>
      </div>
    </div>
  );
};

export default Dashboard;

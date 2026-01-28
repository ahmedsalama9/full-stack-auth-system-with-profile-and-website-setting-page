import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Auth from "./Components/Auth";
import Dashboard from "./Page/Dashboard";
import Profile from "./Page/Profile";
import Settings from "./Page/Setting";
import type { JSX } from "react/jsx-runtime";
import Welcom from "./Components/Welcom";

const PrivateRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  return localStorage.getItem("token") ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Auth />} />
      <Route
        path="/welcome"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <Settings />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;

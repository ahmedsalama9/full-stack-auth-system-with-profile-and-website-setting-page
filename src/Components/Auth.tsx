import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api";

interface FormInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState<FormInput>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      if (isLogin) {
        const res = await api.post("/login", {
          email: formData.email,
          password: formData.password,
        });
        localStorage.setItem("token", res.data.token);
        navigate("/welcome");
      } else {
        await api.post("/register", {
          name: formData.fullName,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.confirmPassword,
        });
        setMessage("Account is created successfully, pls login agin");
        setIsLogin(true);
        setFormData({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "error from the catch");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#061E29] px-4 text-white">
      <div className="w-full max-w-md bg-[#0C2A3F] rounded-2xl p-8 shadow-lg">
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`px-6 py-2 rounded-l-xl font-semibold cursor-pointer ${
              isLogin ? "bg-[#1D546D]" : "bg-[#061E29] text-white/70"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`px-6 py-2 rounded-r-xl font-semibold ${
              !isLogin
                ? "bg-[#1D546D]"
                : "bg-[#061E29] text-white/70 cursor-pointer"
            }`}
          >
            Register
          </button>
        </div>

        {message && <p className="text-green-400 mb-4">{message}</p>}
        {error && <p className="text-red-400 mb-4">{error}</p>}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="p-3 rounded-lg bg-[#061E29] placeholder-white/50"
            />
          )}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="p-3 rounded-lg bg-[#061E29] placeholder-white/50"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="p-3 rounded-lg bg-[#061E29] placeholder-white/50"
          />
          {!isLogin && (
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="p-3 rounded-lg bg-[#061E29] placeholder-white/50"
            />
          )}
          <button
            type="submit"
            className="mt-4 bg-[#1D546D] py-3 rounded-lg font-semibold hover:bg-[#1D546D]/60 cursor-pointer"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;

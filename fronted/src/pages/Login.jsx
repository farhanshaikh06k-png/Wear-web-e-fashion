import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await api.post("/auth/login", data);

      const user = res.data.user;
      const userId = user._id;

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("user", JSON.stringify(user));

      window.dispatchEvent(new Event("authChanged"));

      setMsg("Login Successful");

      setTimeout(() => navigate("/"), 800);

    } catch (err) {
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE PREMIUM */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-black via-zinc-900 to-black text-white items-center justify-center p-12 relative overflow-hidden">

        <div className="absolute w-72 h-72 bg-amber-400/10 rounded-full blur-3xl top-10 left-10"></div>
        <div className="absolute w-72 h-72 bg-pink-500/10 rounded-full blur-3xl bottom-10 right-10"></div>

        <div className="text-center z-10">
          <h1 className="text-5xl font-extrabold tracking-tight">
            Wear<span className="text-pink-500">Web</span>
          </h1>
          <p className="text-gray-400 text-lg mt-2">
            Premium fashion starts here
          </p>
        </div>
      </div>

      {/* RIGHT SIDE PREMIUM */}
      <div className="flex items-center justify-center w-full md:w-1/2 px-6 bg-gradient-to-br from-gray-50 to-gray-100">

        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">

          <h2 className="text-3xl font-bold mb-2 text-center text-gray-900">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Sign in to continue shopping
          </p>

          {msg && (
            <p className={`text-center mb-4 font-medium ${
              msg.includes("Successful") ? "text-green-600" : "text-red-500"
            }`}>
              {msg}
            </p>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-black via-zinc-800 to-black text-white p-3 rounded-xl hover:scale-105 transition font-medium shadow-lg"
            >
              Sign In
            </button>

            <p className="text-center text-sm text-gray-500">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/signup")}
                className="text-pink-500 cursor-pointer font-medium hover:underline"
              >
                Create one
              </span>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}
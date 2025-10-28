import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const navigate = useNavigate();

  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  // Signup states
  const [signupUsername, setSignupUsername] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // Login states
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  //SIGNUP HANDLER 
  const handleSignup = async () => {
    if (!signupUsername || !signupPassword) {
      toast.error("Please fill both fields");
      return;
    }

    try {
      const res = await axios.post(`${BASE_URL}/api/v1/signup`, {
        username: signupUsername,
        password: signupPassword,
      });

      if (res.status === 200) {
      toast.success("Account created successfully!");
        setSignupUsername("");
        setSignupPassword("");
      }
    } catch (err) {
      if (err.response?.status === 411) {
        toast.error("Account already exists");
      } else {
        toast.error("Something went wrong during signup");
        console.error(err);
      }
    }
  };

  //LOGIN HANDLER
  const handleLogin = async () => {
    if (!loginUsername || !loginPassword) {
      toast.error("Please fill both fields");
      return;
    }

    try {
      const res = await axios.post(`${BASE_URL}/api/v1/signin`, {
        username: loginUsername,
        password: loginPassword,
      });

      const data = res.data;

      if (res.status === 200) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userID);
        toast.success("Logged in successfully!");
        navigate("/HomePage");
      }
    } catch (err) {
      if (err.response?.status === 403) {
        toast.error("Invalid username or password");
      } else {
        toast.error("Something went wrong during login");
        console.error(err);
      }
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-pink-100 to-pink-300 justify-center items-center font-sans">
      <div className="flex bg-white shadow-2xl rounded-3xl overflow-hidden w-[70vw] h-[75vh]">
        {/* LEFT SIDE - SIGNUP */}
        <div className="flex flex-col justify-center items-center w-1/2 bg-gradient-to-br from-pink-500 to-pink-800 text-white p-10">
          <h1 className="text-4xl font-bold mb-2">Welcome to LinkMind</h1>
          <p className="text-lg text-white mb-8">
            Build your digital second brain and never lose an idea again.
          </p>

          <div className="flex flex-col gap-4 w-full max-w-sm">
            <input
              type="text"
              placeholder="Username"
              value={signupUsername}
              onChange={(e) => setSignupUsername(e.target.value)}
              className="outline-none h-12 rounded-xl px-4 text-white focus:ring-2 focus:ring-pink-200"
            />
            <input
              type="password"
              placeholder="Password"
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              className="outline-none h-12 rounded-xl px-4 text-white focus:ring-2 focus:ring-pink-200"
            />
            <button
              onClick={handleSignup}
              className="bg-white text-pink-600 font-semibold py-3 rounded-xl hover:bg-pink-100 transition-all cursor-pointer"
            >
              Create my Account
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - LOGIN */}
        <div className="flex flex-col justify-center items-center w-1/2 p-10 bg-gray-50">
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-500 mb-8">Login to continue your journey</p>

          <div className="flex flex-col gap-4 w-full max-w-sm">
            <input
              type="text"
              placeholder="Username"
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              className="outline-none h-12 rounded-xl px-4 bg-white shadow-sm focus:ring-2 focus:ring-pink-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="outline-none h-12 rounded-xl px-4 bg-white shadow-sm focus:ring-2 focus:ring-pink-400"
            />
            <button
              onClick={handleLogin}
              className="bg-pink-400 text-white font-semibold py-3 rounded-xl hover:bg-pink-500 transition-all cursor-pointer"
            >
              Login
            </button>
          </div>

          <p className="text-gray-500 text-sm mt-8">
            Don’t have an account?{" "}
            <span
              className="text-pink-600 font-semibold cursor-pointer hover:underline"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
            >
              Create one now
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

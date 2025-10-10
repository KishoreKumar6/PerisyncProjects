import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const payload = {
        email,
        password,
        deviceInfo: {
          appType: "Project Admin",
          browser: "Chrome",
          deviceName: "browser",
          fbToken: "",
          ipAddress: "49.207.241.166",
          os: "Linux",
          platform: "app",
        },
      };

      const response = await axios.post(
        "https://hyqoo.perisync.work/api/v1/hq/user/login",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json, text/plain, */*",
          },
        }
      );

      if (response.status === 200) {
        localStorage.setItem("hyqooToken", response.headers.at);

        // navigate("/talent-profile/list");
        navigate("/dashboard");
        toast.success("Login successful!");
      }
    } catch (error) {
      console.error("Login failed", error);
      toast.error("Invalid credentials!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-7">
        <h1 className="text-2xl font-semibold mb-2">
          Welcome to Hyqoo! <span className="inline-block">👋🏻</span>
        </h1>
        <p className=" text-gray-500 mb-6">
          Please sign-in to your account and start the adventure.
        </p>
        <div className="mb-4 peer group">
          <label className="block mt-1 group-focus:shadow-2xl group-focus:text-orange-600 text-sm font-medium text-gray-700 peer-focus:text-orange-600 transition-colors">
            Email
          </label>
          <input
            type="email"
            className="peer w-full px-3 py-1 rounded-md border focus:ring-2 ring-orange-500 focus:outline-none border-gray-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            id="email"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-3 py-1 border border-gray-300 rounded-md focus:ring-2 ring-orange-500 focus:outline-none pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 px-3 cursor-pointer flex items-center"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>
        <button
          disabled={isLoading}
          onClick={handleLogin}
          className="w-full bg-orange-600 font-semibold hover:bg-orange-700 cursor-pointer text-white py-2 rounded-md transition duration-200"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

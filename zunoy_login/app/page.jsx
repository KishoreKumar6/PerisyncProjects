"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function Home() {
  const [inputName, setInputName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [inputPassword, setInputPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if ((inputName.trim() !== "", inputPassword.trim() !== "")) return;

    setLoading(true);

    const payload = {
      email: inputName,
      password: inputPassword,
      killSession: false,
      deviceInfo: {
        platform: "web",
        os: "Windows 10",
        browser: "Edge 139",
        device: "browser",
        deviceName: "Windows 10",
        ipAddress: "106.51.222.27",
        productID: 1,
      },
    };

    try {
      const res = await axios.post(
        `https://api.zunoy.com/api/v1/acc/login`,
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (res.status === 200 || res.status === 206) {
        localStorage.setItem("zunoy_login", res.headers.at);

        Cookies.set("cookie-test", res.headers.at);
        router.push("/dashboard/support");
      }
    } catch (error) {
      console.error("Login Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-between bg-white px-3">
      <div className="flex w-full h-screen items-center justify-center">
        <div className="flex w-full h-screen rounded-lg overflow-hidden ">
          {/* Left */}
          <div className="lg:max-w-7xl mx-auto lg:w-2/4 bg-white py-10 flex flex-col justify-center">
            <div className="lg:px-20 lg:w-3/5 mx-auto">
              <div className="py-5 flex items-center gap-2">
                <img
                  src="https://account.zunoy.com/zunoy-light.svg"
                  alt="Zunoy"
                  className="w-35"
                />
              </div>

              <h1 className="text-2xl font-bold">Login</h1>
              <p className="mb-5 text-gray-600 text-sm">
                Don’t have an account?{" "}
                <Link
                  href="/register"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Register
                </Link>
              </p>

              <form className="space-y-4">
                {/* Email */}
                <div className="py-3 px-4 rounded-lg w-100 border border-gray-300">
                  {/* <label className="text-sm font-medium mb-1 text-blue-700">
                    Email Address
                  </label> */}
                  <input
                    type="email"
                    value={inputName}
                    onChange={(e) => setInputName(e.target.value)}
                    className="w-full text-sm rounded-lg focus:outline-none"
                    required
                    placeholder="Email Address"
                  />
                </div>

                {/* Password */}
                <div className="py-3 px-4 rounded-lg w-100 border border-gray-300">
                  {/* <label className="text-sm font-medium mb-1 text-blue-700">
                    Password
                  </label> */}
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={inputPassword}
                      onChange={(e) => setInputPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full text-sm focus:outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500"
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-100 bg-[#0a66c2] transition-all duration-200 text-white py-2 rounded-lg hover:bg-blue-900 font-medium cursor-pointer"
                  onClick={() => handleLogin()}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              <div className="mt-4">
                <Link
                  href="/forgot-password"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="hidden lg:w-2/5 bg-[linear-gradient(159.28deg,rgb(10,102,194)_0%,rgb(0,65,130)_100%)] text-white p-10 lg:flex flex-col justify-center">
            <h2 className="text-md text-yellow-300 mb-8 font-bold">
              All in one SaaS Platform
            </h2>
            <h3 className="text-4xl font-bold mb-10">
              One Platform, Multiple Solution, Zero Hassle.
            </h3>
            <div className="space-y-4 max-w-2xl">
              <div className="flex gap-4">
                <img src="https://dev-account.zunoy.com/onelogin.svg" />
                <p>
                  <span className="font-bold">One login, full access-</span>{" "}
                  Seamlessly manage your Forms, Monitors, APIs, Documentations,
                  HBMs and authenticator tools from one unified dashboard.
                </p>
              </div>

              <div className="flex gap-4">
                <img src="https://dev-account.zunoy.com/personal.svg" />
                <p>
                  <span className="font-bold">Personalised experience-</span>{" "}
                  Get suggestions, alerts, and dashboards based on your activity
                  and usage pattern.
                </p>
              </div>
              <div className="flex gap-4">
                <img src="https://dev-account.zunoy.com/tools.svg" />
                <p>
                  <span className="font-bold">Easy access to tools- </span>
                  Instantly reach your saved forms, API endpoints, uptime
                  monitors, team ipsum and many more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

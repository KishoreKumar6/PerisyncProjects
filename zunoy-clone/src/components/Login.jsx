import React, { useState } from "react";
import ZunoyLogo from "../assets/ZunoyLogo.png";
import LoginImage1 from "../assets/LoginImage1.png";
import LoginImage2 from "../assets/LoginImage2.png";
import LoginImage3 from "../assets/LoginImage3.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const rightSideSentencesArray = [
    {
      topic: "One login, full access -",
      sentence:
        "Seamlessly manage your Forms, Monitors, APIs, Documentations, HBMs and authenticator tools from one unified dashboard.",
      image: LoginImage1,
    },
    {
      topic: "Personalised experience -",
      sentence:
        "Get suggestions, alerts, and dashboards based on your activity and usage pattern.",
      image: LoginImage2,
    },
    {
      topic: "Easy access to tools -",
      sentence:
        "Instantly reach your saved forms, API endpoints, uptime monitors, team ipsum and many more.",
      image: LoginImage3,
    },
  ];
  console.log("username", userName);
  console.log("userPassword", userPassword);
  console.log(rightSideSentencesArray[0].image);
  console.log("showPassword", showPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      email: userName,
      password: userPassword,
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
      const response = await axios.post(
        "https://znginx.perisync.work/api/v1/acc/login",
        payload
      );
      console.log("Response:", response.data);
      toast.success("Login successful! Redirecting...");
      navigate("/projects");
    } catch (err) {
      console.error("Error:", err);
      toast.error("Login Failed, Please check the Password and Email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Side */}
      <div className="flex flex-col justify-center items-center lg:w-3/4 w-full">
        <div className="lg:w-[50%] sm:w-[60%] w-[80%]">
          <div className="flex items-center gap-2 mb-6">
            <img src={ZunoyLogo} alt="Zunoy" className="w-37 " />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Login</h2>
          <p className="text-gray-600 text-sm mb-4">
            Don’t have an account?
            <span className="text-blue-600 cursor-pointer hover:underline ml-1">
              Register
            </span>
          </p>
          <div className="mb-3 relative">
            <label className="absolute left-2 text-xs text-gray-400 block mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className=" w-full px-2 py-4 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs "
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
            />
          </div>
          <div className="mb-4">
            <div className="relative">
              <label className="absolute left-2 text-xs text-gray-400 block mb-1">
                Password
              </label>
              <div className="relative"></div>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full px-2 py-3 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                onChange={(e) => setUserPassword(e.target.value)}
                value={userPassword}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 py-3 right-0 flex items-center px-3 text-gray-500
                hover:bg-gray-300 rounded-full cursor-pointer"
              >
                {showPassword ? (
                  <img
                    width="24"
                    height="24"
                    src="https://img.icons8.com/material-sharp/24/hide.png"
                    alt="hide"
                    className="cursor-pointer "
                  />
                ) : (
                  <img
                    width="24"
                    height="24"
                    src="https://img.icons8.com/material-sharp/24/visible.png"
                    alt="visible"
                    className="cursor-pointer"
                  />
                )}
              </button>
            </div>
          </div>
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg mb-2 cursor-pointer"
            onClick={handleSubmit}
          >
            {loading ? "Loading..." : "Login"}
          </button>
          <span className="text-sm text-blue-600 cursor-pointer hover:underline">
            Forgot Password?
          </span>{" "}
        </div>
        <hr></hr>
        <footer className="border-t border-gray-400 text-gray-600 text-xs w-full px-4 py-4 absolute bottom-0 lg:w-[58%]">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 lg:justify-start">
            <p className="hover:underline cursor-pointer">Terms & Conditions</p>
            <p className="hover:underline cursor-pointer">Privacy Policy</p>
            <p className="hover:underline cursor-pointer">Refund Policy</p>
            <p className="hover:underline cursor-pointer">Shipping Policy</p>
            <p className="hover:underline cursor-pointer">Contact Us</p>
            <p className="hover:underline cursor-pointer">
              © 2025, Zunoy All Rights Reserved build: 2.0.0
            </p>
          </div>
        </footer>
      </div>

      {/* Right Side */}

      <div className=" bg-blue-800 lg:flex flex-col justify-center px-15 text-white hidden w-3/6 ">
        <p className="text-yellow-300 font-semibold mb-10 text-md">
          All in one SaaS Platform
        </p>
        <h1 className="text-4xl font-bold mb-12 ">
          One Platform, Multiple <br /> Solutions, Zero Hassle.
        </h1>

        <div className="space-y-6">
          {rightSideSentencesArray.map((sentence, index) => (
            <div key={index} className="flex gap-4 items-center">
              <img
                src={sentence.image}
                alt="no image"
                className="w-8 h-8"
              ></img>
              <p className="font-semibold text-md text-white">
                {sentence.topic}
                <span className="text-blue-100 font-normal">
                  {sentence.sentence}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default Login;

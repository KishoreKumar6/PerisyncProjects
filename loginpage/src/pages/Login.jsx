import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import horizontalLine from "../assets/horizontalline.png";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordBox, setPasswordBox] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const checkEmail = async () => {
    const res = await axios.post(
      "https://zz.perisync.work/account/login/checkEmail?type=web",
      { EmailAddr: email },
      { headers: { "Content-Type": "application/json" } }
    );
    return res;
  };

  const verifyPassword = async () => {
    const res = await axios.post(
      "https://zz.perisync.work/account/login/verifyPswd",
      {
        EmailAddr: email,
        password: password,
        Platform: "web",
        MetaData: {
          osName: "Windows",
          osVersion: "10",
          Device: "Blink",
          browserName: "Edge",
          browserVersion: "140.0.0.0",
          ipaddress: "106.51.221.89",
          MAcAddr: "140.0.0.0",
        },
      },
      { headers: { "Content-Type": "application/json" } }
    );
    return res;
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      if (!passwordBox) {
        const res = await checkEmail();
        if (res.status === 200) {
          setPasswordBox(true);
        } else {
          throw new Error(res.data?.message || "Email check failed");
        }
      } else {
        const res = await verifyPassword();
        if (res.status === 200) {
          console.log("Login success", res.data);
          localStorage.setItem("loginToken", res.data?.AccessToken);
          localStorage.setItem("loginSidToken", res.data?.sid);
          navigate("/questions");
        } else {
          throw new Error(res.data?.message || "Password verification failed");
        }
      }
    } catch (err) {
      console.error("Axios Error:", err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex max-w-5xl mt-[10%] mx-auto text-center">
        <div className="flex flex-col w-full max-w-sm mx-auto">
          <p className="flex justify-center">
            {/* icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 48 48"
            >
              <path fill="#E8EAF6" d="M42 39L6 39 6 23 24 6 42 23z"></path>
              <path
                fill="#C5CAE9"
                d="M39 21L34 16 34 9 39 9zM6 39H42V44H6z"
              ></path>
              <path
                fill="#B71C1C"
                d="M24 4.3L4 22.9 6 25.1 24 8.4 42 25.1 44 22.9z"
              ></path>
              <path fill="#D84315" d="M18 28H30V44H18z"></path>
              <path fill="#01579B" d="M21 17H27V23H21z"></path>
              <path
                fill="#FF8A65"
                d="M27.5,35.5c-0.3,0-0.5,0.2-0.5,0.5v2c0,0.3,0.2,0.5,0.5,0.5S28,38.3,28,38v-2C28,35.7,27.8,35.5,27.5,35.5z"
              ></path>
            </svg>
          </p>
          <h1 className="text-4xl font-bold">Welcome home</h1>
          <p className="text-sm text-gray-900">Please enter your details</p>

          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded-full mt-5 px-3 py-2 border-gray-300 focus:outline-none focus:ring-2 ring-blue-500"
            placeholder="Email"
          />

          {passwordBox && (
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded-full mt-5 px-3 py-2 border-gray-300 focus:outline-none focus:ring-2 ring-blue-500"
              placeholder="Password"
            />
          )}

          {error && <p className="text-red-500 text-xs mt-2">{error}</p>}

          <div className="mt-3 flex justify-between">
            <div>
              <input type="checkbox" className="cursor-pointer" />
              <label className="ml-2 text-xs">Remember for 30 days</label>
            </div>
            <div className="flex items-center">
              <p className="text-xs text-blue-700 cursor-pointer hover:text-blue-800">
                forget password?
              </p>
            </div>
          </div>

          <button
            className="border rounded-full bg-blue-500 border-blue-500 text-white font-semibold mt-5 py-2 cursor-pointer hover:bg-blue-600 disabled:opacity-50"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Loading..." : passwordBox ? "Sign" : "Verify Email"}
          </button>

          <div className="flex items-center justify-center mt-5">
            <img src={horizontalLine} className="w-30" alt="" />
            <p className="mx-2 text-sm">or</p>
            <img src={horizontalLine} className="w-30" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

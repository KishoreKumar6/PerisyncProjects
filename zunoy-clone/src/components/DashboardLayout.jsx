import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import MockAPI from "../assets/MockAPI.png";
import ZunoyLogo from "../assets/zunoyLogo1.png";
import { Sidebar, Moon, Bell, User, Layers, Globe } from "lucide-react";

const DashboardLayout = () => {
  const location = useLocation();

  return (
    <div>
      <div className="py-1 px-4 flex justify-between border-b border-gray-300">
        <div className="flex gap-4 items-center">
          <img src={ZunoyLogo} className="w-7 h-7" alt="Zunoy Logo" />
          <img src={MockAPI} className="w-40 h-7" alt="Mock API" />
          <div className="border-l border-gray-400 pl-4">
            <p className="text-xs text-gray-600">Workspace</p>
            <p className="text-xs text-blue-700 font-bold">
              My First Workspace
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1">
            <Sidebar size={23} strokeWidth={2} className="text-gray-500" />
          </div>
          <Moon
            size={30}
            strokeWidth={2}
            className="cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1 text-gray-500"
          />
          <Bell
            size={30}
            className="cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1 text-gray-500"
          />
          <User
            size={25}
            strokeWidth={2}
            className="cursor-pointer hover:bg-gray-100 rounded-full text-gray-500"
          />
        </div>
      </div>

      <div className="border-b border-gray-300 px-4">
        <div className="flex gap-6 py-2">
          <Link
            to="/projects"
            className={`py-2 rounded-md text-xs font-medium px-4 flex gap-2 ${
              location.pathname === "/projects"
                ? "bg-gray-100 text-black"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Globe
              size={15}
              className={`${
                location.path === "/projects" ? "text-blue-600" : "text-gray-600"
              }`}
            />
            <label className="cursor-pointer">Projects</label>
          </Link>

          <Link
            to="/global"
            className={`py-2 rounded-md text-xs font-medium px-3 flex gap-2 ${
              location.pathname === "/global"
                ? "bg-gray-100 text-black"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Layers
              size={15}
              className={` ${
                location.pathname === "/global"
                  ? "text-blue-600"
                  : "text-gray-600"
              }`}
            />
            <label className="cursor-pointer">Global Definitions</label>
          </Link>
        </div>
      </div>

      {/* Main page */}
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;

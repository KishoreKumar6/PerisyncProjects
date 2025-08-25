import { useState } from "react";
import {
  FaStar,
  FaCalendarAlt,
  FaUser,
  FaTasks,
  FaPlus,
  FaEnvelope,
  FaRegCalendar,
  FaUsers,
  FaPen,
  FaCheck,
  FaBars,
} from "react-icons/fa";
import { FiSun } from "react-icons/fi";
import { MdApps } from "react-icons/md";

export default function Sidebar({ activeTab, setActiveTab, todos }) {
  const [collapsed, setCollapsed] = useState(false);
  const [isOpen, setIsOpen] = useState(true); // for mobile toggle

  const menuItems = [
    { name: "My Day", icon: <FiSun className="w-5 h-5 shrink-0" /> },
    { name: "Important", icon: <FaStar /> },
    { name: "Planned", icon: <FaCalendarAlt /> },
    { name: "Assigned to me", icon: <FaUser /> },
    { name: "Tasks", icon: <FaTasks /> },
  ];

  const getCount = (tab) => {
    if (tab === "Important") return todos.filter((t) => t.important).length;
    if (tab === "Planned") return todos.filter((t) => t.dueDate).length;
    if (tab === "Tasks") return todos.length;
    if (tab === "My Day") return todos.length;
    return 0;
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen flex-col bg-white shadow-md transition-all duration-300 z-40
        ${collapsed ? "w-16" : "lg:w-70 md:w-50 sm:w-25 hidden"} 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:flex`}
      >
        {/* Top Bar with toggle button */}
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "justify-between"
          } bg-blue-700 text-white px-4 py-3 h-13 font-semibold text-xl`}
        >
          {!collapsed && (
            <span className="flex items-center gap-4">
              <MdApps className="text-white w-6 h-6" />
              To Do
            </span>
          )}
          <FaBars
            className="cursor-pointer text-blue-700 text-xl"
            onClick={() => setCollapsed(!collapsed)}
          />
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p space-y-1 overflow-y-auto">
          <div
            className={`flex items-center ${
              collapsed ? "justify-center" : "justify-between"
            } bg-white text-white px-4 py-3 h-13 font-semibold text-xl`}
          >
            {!collapsed && <span>To Do</span>}
            <FaBars
              className="cursor-pointer text-gray-700 text-xl relative"
              onClick={() => setCollapsed(!collapsed)}
            />
          </div>
          {menuItems.map((item) => {
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center justify-between w-full px-3 py-2  transition-all mb-2 cursor-pointer
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-semibold border-l-4 border-blue-600 pl-2"
                      : "text-gray-700 text-sm hover:bg-gray-100 border-l-4 border-transparent"
                  }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {!collapsed && item.name}
                </span>
                {!collapsed && (
                  <span className="text-sm text-gray-500">
                    {getCount(item.name)}
                  </span>
                )}
              </button>
            );
          })}

          {/* Divider + New List */}
          <hr className="text-gray-300 mt-5 mb-5" />
          <button className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-gray-100 rounded-md">
            <FaPlus /> {!collapsed && "New list"}
          </button>
        </nav>

        {/* Bottom Icons */}
        <div className="flex justify-around p-3 border-t mt-auto text-gray-400 text-lg">
          <FaEnvelope />
          <FaRegCalendar />
          <FaUsers />
          <FaPen />
          <FaCheck />
        </div>
      </div>
    </>
  );
}

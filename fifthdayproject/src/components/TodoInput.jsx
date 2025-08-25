import { useState } from "react";
import {
  FaCalendarAlt,
  FaBell,
  FaRedo,
  FaThLarge,
  FaBars,
  FaSortAmountDown,
  FaLayerGroup,
  FaLightbulb,
} from "react-icons/fa";
import { FiSun } from "react-icons/fi";

export default function TodoInput({ addTodo }) {
  const [task, setTask] = useState("");
  const [viewMode, setViewMode] = useState("Grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    addTodo(task);
    setTask("");
  };

  const toggleDropdown = (type) => {
    setActiveDropdown((prev) => (prev === type ? null : type));
  };

  return (
    <div className="bg-white">
      {/* Top Planner Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 py-4 bg-gray-50 sm:px-6">
        {/* Left: Title, Date, View Toggle */}
        <div className="flex flex-wrap items-center gap-4 min-w-0">
          <div>
            <h1 className="text-lg sm:text-xl font-semibold flex items-center gap-2">
              <FiSun className="text-gray-800 w-5 h-5 shrink-0" />
              <span className="truncate">My Day</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              Monday, August 18
            </p>
          </div>

          {/* View Toggle Buttons */}
          <div className="flex gap-2 sm:gap-4 text-gray-800">
            <button
              onClick={() => setViewMode("Grid")}
              className={`flex items-center gap-1 px-2 py-1 rounded-md text-md hover:bg-white hover:cursor-pointer ${
                viewMode === "Grid" ? "bg-gray-100 underline font-semibold" : ""
              }`}
            >
              <FaThLarge /> Grid
            </button>
            <button
              onClick={() => setViewMode("List")}
              className={`flex items-center gap-1 px-2 py-1 rounded-md text-md hover:bg-white hover:cursor-pointer ${
                viewMode === "List" ? "bg-gray-100 underline font-semibold" : ""
              }`}
            >
              <FaBars /> List
            </button>
          </div>
        </div>

        {/* Right: Search + Sort/Group/Suggestions */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4 text-sm text-gray-500 relative mt-10 bottom-6">
          {/* Dropdown Buttons */}
          {["sort", "group", "suggestions"].map((type) => {
            const icons = {
              sort: <FaSortAmountDown />,
              group: <FaLayerGroup />,
              suggestions: <FaLightbulb />,
            };
            const labels = {
              sort: "Sort",
              group: "Group",
              suggestions: "Suggestions",
            };
            const options = {
              sort: ["By Date", "By Priority", "By Status"],
              group: ["By Project", "By Assignee", "By Tag"],
              suggestions: ["Smart Sort", "Auto Group", "AI Tips"],
            };

            return (
              <div key={type} className="relative">
                <button
                  className="flex items-center gap-1 p-1 hover:bg-white hover:cursor-pointer"
                  onClick={() => toggleDropdown(type)}
                >
                  {icons[type]} {labels[type]}
                </button>
                {activeDropdown === type && (
                  <div className="absolute top-full left-0 mt-1 bg-white shadow-md rounded text-black text-sm z-10 w-40">
                    {options[type].map((opt) => (
                      <div
                        key={opt}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Task Input + Icons + Add Button */}
      <form onSubmit={handleSubmit} className="border-t border-gray-200 shadow">
        {/* Top Row: Checkbox + Input */}
        <div className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-6">
          <span className="w-4 h-4 rounded-full border border-blue-400 shrink-0"></span>
          <input
            type="text"
            placeholder="Add a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 min-w-0 outline-none text-blue-600 placeholder-blue-600 bg-transparent text-sm sm:text-base"
          />
        </div>

        {/* Bottom Row: Icons + Add Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 py-3 bg-gray-50 border-t border-gray-200 sm:px-6">
          <div className="flex gap-4">
            <FaCalendarAlt
              className="cursor-pointer text-gray-500 hover:text-blue-600"
              title="Set due date"
            />
            <FaBell
              className="cursor-pointer text-gray-500 hover:text-blue-600"
              title="Set reminder"
            />
            <FaRedo
              className="cursor-pointer text-gray-500 hover:text-blue-600"
              title="Repeat task"
            />
          </div>
          <button
            type="submit"
            className="border border-gray-300 px-3 py-1 text-sm rounded hover:bg-gray-100 cursor-pointer w-full sm:w-auto"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}

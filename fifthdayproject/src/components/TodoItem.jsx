import { useState, useRef, useEffect } from "react";
import {
  FaEllipsisV,
  FaTrash,
  FaEdit,
  FaRegStar,
  FaStar,
  FaInfoCircle,
  FaBell,
  FaCalendarAlt,
  FaRedo,
  FaTag,
  FaPaperclip,
  FaSun,
} from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

// Helper function to calculate label
const getCreatedLabel = (createdAt) => {
  if (!createdAt) return "";
  const now = new Date();
  const created = new Date(createdAt);

  const diffTime = now - created;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Created Today";
  if (diffDays === 1) return "Created Yesterday";

  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);

  if (created >= startOfWeek && created <= endOfWeek) {
    return "Created This Week";
  }

  const startOfLastWeek = new Date(startOfWeek);
  startOfLastWeek.setDate(startOfLastWeek.getDate() - 7);
  const endOfLastWeek = new Date(startOfLastWeek);
  endOfLastWeek.setDate(startOfLastWeek.getDate() + 6);

  if (created >= startOfLastWeek && created <= endOfLastWeek) {
    return "Created Last Week";
  }

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  if (created >= startOfMonth) {
    return "Created This Month";
  }

  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
  if (created >= startOfLastMonth && created <= endOfLastMonth) {
    return "Created Last Month";
  }

  return "Created " + created.toLocaleDateString();
};

// Categories
const categories = [
  { name: "Blue category", color: "bg-blue-500" },
  { name: "Green category", color: "bg-green-500" },
  { name: "Orange category", color: "bg-orange-500" },
  { name: "Purple category", color: "bg-purple-500" },
  { name: "Red category", color: "bg-red-500" },
  { name: "Yellow category", color: "bg-yellow-400" },
];

export default function TodoItem({ todo, toggleImportant, deleteTodo, editTodo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);
  const [showSidebar, setShowSidebar] = useState(false);
  const [dueDate, setDueDate] = useState(todo.dueDate || "");
  const [selectedCategories, setSelectedCategories] = useState(todo.categories || []);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const categoryRef = useRef(null);

  // Close category dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleEditSave = () => {
    if (newTitle.trim() !== "") {
      editTodo(todo.id, newTitle);
      setIsEditing(false);
    }
  };

  const handleDateChange = (e) => {
    setDueDate(e.target.value);
  };

  const toggleCategory = (category) => {
    if (selectedCategories.find((c) => c.name === category.name)) {
      setSelectedCategories(selectedCategories.filter((c) => c.name !== category.name));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  return (
    <div className="flex relative">
      {/* Main Content */}
      <div
        className={`grid grid-cols-[30px_1fr_180px_100px_40px] items-center px-4 py-3 hover:bg-gray-50 text-sm transition-all duration-300 ${
          showSidebar ? "w-2/3" : "w-full"
        }`}
      >
        {/* Round button */}
        <div className="flex justify-center">
          <button
            aria-label="Select task"
            className="w-4 h-4 rounded-full border-2 border-blue-500 shrink-0"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        {/* Title with info icon */}
        <div className="flex justify-between items-center w-full overflow-hidden">
          {isEditing ? (
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onBlur={handleEditSave}
              autoFocus
              className="border px-2 py-1 rounded-md w-full"
            />
          ) : (
            <>
              <span className="truncate pr-2">{todo.title}</span>
              <FaInfoCircle
                className="text-gray-700 hover:text-blue-500 cursor-pointer shrink-0 mr-10"
                onClick={() => setShowSidebar(true)}
              />
            </>
          )}
        </div>

        {/* Due Date with hover date picker */}
        <div className="group relative flex items-center text-gray-700">
          <span>{dueDate || "-"}</span>
          <input
            type="date"
            value={dueDate}
            onChange={handleDateChange}
            className="absolute left-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white border rounded px-2 py-1 text-xs cursor-pointer"
            style={{ zIndex: 10 }}
          />
        </div>

        {/* Importance */}
        <div className="flex justify-center">
          <button
            onClick={() => toggleImportant(todo.id)}
            aria-label="Toggle importance"
            className="p-1"
          >
            {todo.important ? (
              <FaStar className="text-blue-500 mr-10" />
            ) : (
              <FaRegStar className="text-blue-500 mr-10" />
            )}
          </button>
        </div>

        {/* Actions */}
        <div className="relative flex justify-end">
          <button
            className="p-2 rounded-full hover:cursor-pointer hover:bg-gray-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaEllipsisV />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-8 w-28 bg-white border border-gray-200 shadow-md rounded-md z-10">
              {isEditing ? (
                <button
                  className="w-full text-left px-3 py-2 hover:bg-gray-100"
                  onClick={handleEditSave}
                >
                  Save
                </button>
              ) : (
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setIsEditing(true);
                    setMenuOpen(false);
                  }}
                >
                  <FaEdit /> Edit
                </button>
              )}
              <button
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100 text-red-600 cursor-pointer"
                onClick={() => deleteTodo(todo.id)}
              >
                <FaTrash /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar */}
      {showSidebar && (
        <div className="fixed top-0 right-0 w-1/4 h-full bg-gray-100 shadow-xl border-l border-gray-200 z-20 transition-all duration-300 overflow-y-auto mt-13">
          <div className="flex items-center justify-between px-4 py-3 bg-white rounded mr-4 ml-4 mt-4">
            <div className="flex items-center gap-3">
              <button className="w-4 h-4 rounded-full border-2 border-blue-500" />
              <span className="font-medium">{todo.title}</span>
            </div>
            <button onClick={() => toggleImportant(todo.id)}>
              {todo.important ? (
                <FaStar className="text-blue-500 cursor-pointer" />
              ) : (
                <FaRegStar className="text-blue-500 cursor-pointer" />
              )}
            </button>
          </div>

          <div className="divide-y px-4">
            <button className="flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-gray-50 bg-white text-sm text-blue-600 border-gray-300">
              <span className="text-gray-500">＋</span> Add step
            </button>
            <button className="flex items-center gap-3 px-4 py-4 w-full text-left hover:bg-gray-50 bg-white rounded mt-2 text-sm text-blue-600 border-gray-300">
              <FaSun className="text-gray-500" /> Added to My Day
            </button>
            <button className="flex items-center gap-3 px-4 py-4 w-full text-left hover:bg-gray-50 bg-white rounded mt-2 text-sm text-gray-700 border-gray-200">
              <FaBell className="text-gray-500" /> Remind me
            </button>
            <button className="flex items-center gap-3 px-4 py-4 w-full text-left hover:bg-gray-50 bg-white rounded text-sm text-blue-600 border-gray-200">
              <FaCalendarAlt className="text-gray-500" /> Today
            </button>
            <button className="flex items-center gap-3 px-4 py-4 w-full text-left hover:bg-gray-50 bg-white rounded text-sm text-gray-700 border-gray-200">
              <FaRedo className="text-gray-500" /> Repeat
            </button>

            {/* Category Picker */}
            <div className="relative border-b border-gray-300" ref={categoryRef}>
              <button
                className="flex items-center gap-3 px-4 py-4 w-full text-left hover:bg-gray-50 bg-white rounded mt-2 text-sm text-gray-700 border-gray-300 cursor-pointer"
                onClick={() => setCategoryOpen(!categoryOpen)}
              >
                <FaTag className="text-gray-500" />
                {selectedCategories.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedCategories.map((c) => (
                      <span
                        key={c.name}
                        className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-gray-100"
                      >
                        <span className={`w-2 h-2 rounded-full ${c.color}`} />
                        {c.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  "Pick categories"
                )}
              </button>

              {categoryOpen && (
                <div className="absolute left-10 bottom-10 mt-1 w-[75%] bg-white rounded shadow-md z-30">
                  {categories.map((c) => (
                    <div
                      key={c.name}
                      className={`flex items-center gap-2 px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm ${
                        selectedCategories.find((sc) => sc.name === c.name)
                          ? "bg-blue-50 font-semibold"
                          : ""
                      }`}
                      onClick={() => toggleCategory(c)}
                    >
                      <span className={`w-2 h-2 rounded-full ${c.color}`} />
                      {c.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="flex items-center gap-3 px-4 py-4 w-full text-left hover:bg-gray-50 bg-white rounded mt-2 text-sm text-gray-700 border-gray-300">
              <FaPaperclip className="text-gray-500" /> Add file
            </button>
            <div className="mt-1">
              <textarea
                type="text"
                className="pt-5 ps-2 text-sm focus:outline-none focus:ring focus:ring-blue-400 border-b border-gray-300 bg-white w-full rounded"
                placeholder="Add Note"
                rows={2}
              />
            </div>
          </div>

          {/* Footer with Created At */}
          <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
            <button
              onClick={() => setShowSidebar(false)}
              className="text-gray-600 hover:text-blue-500 cursor-pointer"
            >
              <FiLogOut size={20} />
            </button>
            <span className="text-md">{getCreatedLabel(todo.createdAt)}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="cursor-pointer hover:text-blue-700"
            >
              <FaTrash />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

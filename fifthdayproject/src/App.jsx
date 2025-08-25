import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { FaSearch } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaQuestionCircle } from "react-icons/fa";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [activeTab, setActiveTab] = useState("My Day");
  const [searchQuery, setSearchQuery] = useState("");

  // Add new task
  const addTodo = (task) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: task,
        dueDate: "2025-08-19", // fixed for demo
        important: false,
        createdAt: new Date().toISOString(), // ✅ added timestamp
      },
    ]);
  };

  // Toggle importance
  const toggleImportant = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, important: !todo.important } : todo
      )
    );
  };

  // Edit task
  const editTodo = (id, newTitle) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  };

  // Delete task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Filter todos based on active tab and search
  const getFilteredTodos = () => {
    let filtered = todos;
    if (activeTab === "Important") {
      filtered = todos.filter((t) => t.important);
    } else if (activeTab === "Planned") {
      filtered = todos.filter((t) => t.dueDate);
    } else if (activeTab === "Tasks") {
      filtered = todos;
    } else {
      filtered = todos; // My Day
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter((t) =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  return (
    <div className="h-screen flex bg-gray-100 sm:text-center">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        todos={todos}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Blue Header */}
        <div className="bg-blue-700 text-white px-6 py-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-4 sm:w-50 w-40">
            <h1 className="text-xl font-bold ml-10">☀️ {activeTab}</h1>
          </div>

          {/* Search Bar */}
          <div className="relative w-[24rem] mr-[12.5rem]">
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-3 py-0.5 rounded text-sm text-black w-full bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm" />
          </div>

          {/* User Initials */}
          <div className="flex gap-4 items-center cursor-pointer">
            <div className="hover:bg-gray-500 px-1 py-1 rounded-lg">
              <FaCog className="text-white w-5 h-5" />
            </div>
            <div className="hover:bg-gray-500 px-1 py-1 rounded-lg">
              <FaQuestionCircle className="text-white w-5 h-5" />
            </div>
            <div className="border py-3 text-white font-bold rounded-full w-6 h-6 flex items-center justify-center hover:bg-gray-500 px-3">
              KK
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-gray-50 p-6 overflow-y-auto ">
          <div className="max-w-6xl mx-auto  rounded-lg p-6 h-full flex flex-col lg:ml-[20%] relative bottom-10 mr-[20%] lg:mr-[0%] md:ml-[20%] md:w-[80%]">
            {/* Input (only for My Day & Tasks) */}
            {(activeTab === "My Day" || activeTab === "Important") && (
              <TodoInput addTodo={addTodo} />
            )}

            {/* Todo List */}
            <TodoList
              todos={getFilteredTodos()}
              toggleImportant={toggleImportant}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

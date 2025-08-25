import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardCards from "./components/DashboardCards";
import { FaPlus } from "react-icons/fa";

export default function App() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 min-h-screen">
        <Header />
        <div className="p-6 ">
          <div className="flex justify-between mb-3">
            <h2 className="text-xl font-bold mb-3">Home</h2>
            <button className="px-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-500 cursor-pointer">
              <FaPlus /> Automation
            </button>
          </div>
          <DashboardCards />
        </div>
      </div>
    </div>
  );
}

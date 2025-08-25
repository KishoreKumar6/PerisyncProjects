import {
  FaHome,
  FaRobot,
  FaEnvelope,
  FaCogs,
  FaUser,
  FaChartBar,
  FaInbox,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white  h-screen p-5 flex flex-col">
      <h1 className="text-2xl font-bold text-blue-600 mb-8">Smartpro.<span className="text-violet-800">ai</span></h1>
      <nav className="flex flex-col gap-4">
        <button className="flex items-center gap-3 p-2 rounded-lg bg-blue-50 text-blue-600 font-medium text-sm cursor-pointer">
          <FaHome /> Get Leads
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaRobot /> My Automations
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaEnvelope /> My Leads
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-smm cursor-pointer">
          <FaCogs /> Integrations
        </button>
        <p className="text-gray-500">CONTENT</p>

        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaUser /> My Account
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaChartBar /> Analytics
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaInbox /> Inbox
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaInbox /> My Automations
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaInbox /> Templates
        </button>
        <p className="text-gray-500">CUSTOMIZATION</p>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaInbox /> Help
        </button>
        <button className="flex items-center gap-3 p-2 text-gray-400 hover:bg-gray-100 rounded-lg text-sm cursor-pointer">
          <FaInbox /> Community
        </button>
      </nav>
    </div>
  );
}

// import { PaperClipIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { MdSend } from "react-icons/md";
import { FaSmile } from "react-icons/fa";
import { FaBolt, FaPaperclip } from "react-icons/fa";
import { MdPushPin } from "react-icons/md";
import { MdPhone } from "react-icons/md";
import { MdEdit } from "react-icons/md";

export default function ChatDetail({ chat }) {
  if (!chat) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <p className="text-gray-500">Select a chat to view details</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white border border-gray-300">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border border-gray-200">
        <img
          src={chat.avatar}
          alt={chat.name}
          className="h-10 w-10 rounded-full"
        />
        <div className="flex-1">
          <h2 className="font-semibold">{chat.name}</h2>
          <p className="text-xs text-gray-500">{chat.applied}</p>
        </div>
        <div className="flex gap-3 text-gray-500">
          <button className="text-gray-500 hover:text-gray-700">
            <MdPushPin size={20} />
          </button>

          <button className="text-gray-500 hover:text-gray-700">
            <MdEdit size={20} />
          </button>

          <button className=" hover:text-green-600">
            <MdPhone size={20} />
          </button>

          <button>📧</button>
        </div>
      </div>

      {/* Subject */}
      <div className="p-6 bg-gray-100 flex justify-between place-items-center">
        <h3 className="text-xl font-bold">{chat.subject}</h3>
        <p className="text-sm text-gray-500">Today 7:29 AM</p>
      </div>

      {/* Email body */}
      <div className="flex-1 overflow-y-auto p-6 bg-gray-100 space-y-4">
        <div>
          {chat.body.split("\n").map((line, idx) => (
            <p key={idx} className="mt-3 first:mt-0">
              {line}
            </p>
          ))}
        </div>

        {/* Attachments (example) */}
        {/* <div>
          <div className="flex justify-between">
            <h4 className="text-md font-semibold mb-2">2 Attachments</h4>
            <button className="flex items-center gap-1 mt-2 text-indigo-600 text-sm font-medium">
              <ArrowDownTrayIcon className="h-4 w-4" /> Download All
            </button>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
              <PaperClipIcon className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm font-semibold">Resume.pdf</p>
                <p className="text-xs text-gray-500">2.0 mb</p>
              </div>
              <ArrowDownTrayIcon className="h-5 w-5 ml-8" />
            </div>
            <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
              <PaperClipIcon className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm font-semibold">Assign.zip</p>
                <p className="text-xs text-gray-500">2.0 mb</p>
              </div>
              <ArrowDownTrayIcon className="h-5 w-5 ml-8" />
            </div>
          </div>
        </div> */}
      </div>

      {/* Reply box */}
      <div className="border border-gray-300 p-3">
        <div className="relative w-full">
          <textarea
            placeholder="Write your reply..."
            className="w-full border border-gray-300 rounded-lg p-2 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows={3}
          />
          <div className="absolute bottom-5 left-4 flex items-center gap-3 text-gray-500">
            <button className="text-gray-400 hover:text-gray-600 transition">
              <FaSmile size={18} />
            </button>
            <button className="text-gray-400 hover:text-gray-600 transition">
              <FaBolt size={18} />
            </button>
            <button className="text-gray-400 hover:text-gray-600 transition">
              <FaPaperclip size={18} />
            </button>
          </div>

          <div className="absolute flex justify-center items-center gap-2 px-2 py-0.5 bottom-4 right-4 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition">
            <h1 className="text-lg  border-r-2   border-r-white/20 pr-1">
              Send
            </h1>
            <MdSend size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}

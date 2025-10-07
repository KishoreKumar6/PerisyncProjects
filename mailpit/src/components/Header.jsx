import React, { useState, useEffect } from "react";
import MessageRow from "./MessageRow";
import axios from "axios";
import {
  Eye,
  Trash2,
  Info,
  Bell,
  Settings,
  Menu,
  X,
  Mail,
  Search,
} from "lucide-react";

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [pageSize, setPageSize] = useState(50);
  const [currentPage, setCurrentPage] = useState(1);

  // https://znginx.perisync.work/5pquFobQ/api/v1/messages

  // Fetch messages

  const fetchMessages = async () => {
    try {
      const res = await axios.get("/api/v1/messages", {
        params: {
          limit: pageSize,
        },
      });
      setMessages(res.data.messages || []);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [pageSize, currentPage]);

  const handleDelete = async () => {
    try {
      await axios.delete("/api/v1/messages");

      console.log("Deleted successfully");
    } catch (err) {
      console.error("Error Deleting:", err);
    }
  };

  const filteredMailbox = messages.filter((mail) =>
    mail.Subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-[#2c3e50] flex items-center justify-between px-3 py-1 text-white">
        {/* Left side */}
        <div className="flex-1 flex items-center space-x-2">
          <div className="flex items-center gap-2">
            <img
              src="https://mailpit.perisync.work/mailpit.svg"
              alt="Mailpit Logo"
              className="w-9 h-12"
            />
            <span className="font-semibold text-xl text-white/80 hidden sm:block hover:text-white cursor-pointer">
              Mailpit
            </span>
          </div>

          <div className="md:ml-20 lg:ml-52 relative w-[89%] md:w-full lg:w-[56%] ">
            <input
              type="text"
              placeholder="Search mailbox"
              className="w-full bg-white text-gray-800 rounded-md py-2 pl-3 pr-10 focus:outline-none border border-gray-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-0 lg:right-0 top-1/2 -translate-y-1/2 bg-[#2c3e50] p-2 rounded-rmd px-2.5 cursor-pointer hover:bg-gray-600 text-gray-600 hover:text-white">
              <Search className=" hover:text-white duration-200 transition-all" />
            </div>
          </div>
        </div>

        <div className="md:flex items-center space-x-2 hidden">
          <select
            className="bg-white text-slate-800 px-3 text-sm py-2 rounded-sm focus:outline-none cursor-pointer"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={200}>200</option>
          </select>
          <span className="text-sm">1-50 of {messages.length}</span>

          {/* ml-33 lg:w-[62%] w-full */}

          <button className="py-3 px-3 rounded-md border cursor-pointer border-gray-300 ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button className="py-3 px-3 border border-gray-300 rounded-md hover:bg-slate-700 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </header>
      <header className="md:hidden px-2 block bg-[#2c3e50]">
        <div className="flex justify-between">
          <div className="">
            <div className="py-1">
              {" "}
              <button
                className="lg:hidden border border-gray-200 cursor-pointer px-2 py-2 rounded-md hover:bg-white hover:text-black text-white duration-200 transition-all"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={20} className="p-1" />
              </button>
            </div>
          </div>
          <div>
            <div className="md:flex items-center space-x-2 ">
              <select className="bg-white text-slate-800 px-3 text-sm py-2 rounded-sm focus:outline-none ">
                <option>50</option>
                <option>100</option>
                <option>200</option>
              </select>
              <span className="text-sm text-white">
                1-50 of {messages.length}
              </span>

              {/* ml-33 lg:w-[62%] w-full */}

              <button className="py-3 px-3 rounded-md border cursor-pointer border-gray-300 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button className="py-3 px-3 border border-gray-300 rounded-md hover:bg-slate-700 cursor-pointer text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar and Main */}
      <div className="flex px-3 gap-6 overflow-hidden ">
        <div className="hidden md:flex lg:flex-col lg:w-74 bg-white justify-between mt-2 relative h-screen">
          <div>
            <div className="bg-[#2c3e50] text-white flex justify-between items-center px-3 py-2 rounded-t-md">
              <span className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Inbox</span>
              </span>
              <span className="bg-gray-600 text-xs px-2 py-0.5 rounded-full">
                {messages.length}
              </span>
            </div>

            <ul className="border border-gray-300 rounded-b-md">
              <li className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-300">
                <Eye className="w-4 h-4 mr-2 text-gray-600" />
                Mark all read
              </li>
              <li
                className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleDelete()}
              >
                <Trash2 className="w-4 h-4 mr-2 text-red-600" />
                Delete all
              </li>
            </ul>
            <div className="mt-auto w-full absolute bottom-15">
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-slate-800">
                  <Info size={16} /> <span>About</span>
                </button>
                <div className="flex items-center space-x-2">
                  <button className="p-1 rounded hover:bg-gray-200 border border-gray-500 ">
                    <Bell size={18} />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-200 border border-gray-500">
                    <Settings size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar (Mobile) */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 bg-black/20 bg-opacity-50 z-50 flex">
            <div className="w-100 bg-white flex flex-col h-full shadow-lg">
              <div className="flex items-center justify-between px-4 py-3 ">
                <h2 className="text-lg cursor-pointer font-semibold">
                  Mailpit
                </h2>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded hover:bg-gray-200 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="ml-3 mr-3 rounded-md border border-gray-300 mt-5">
                <div className="bg-[#2c3e50] rounded-t-md  text-white flex justify-between items-center px-3 py-2 ">
                  <span className="flex items-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Inbox</span>
                  </span>
                  <span className="bg-gray-600 text-xs px-2 py-0.5 rounded-full">
                    {messages.length}
                  </span>
                </div>
                <ul className=" border-gray-300">
                  <li className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-300">
                    <Eye className="w-4 h-4 mr-2 text-gray-600" />
                    Mark all read
                  </li>
                  <li className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer text-red-600">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete all
                  </li>
                </ul>
              </div>

              <div className="flex items-center gap-60 justify-between px-3 py-3 absolute bottom-0">
                <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-slate-800">
                  <Info size={16} /> <span>About</span>
                </button>
                <div className="flex items-center space-x-2">
                  <button className="p-1 rounded hover:bg-gray-200 border border-gray-400">
                    <Bell size={18} />
                  </button>
                  <button className="p-1 rounded hover:bg-gray-200 border border-gray-400">
                    <Settings size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Box */}
        {/* <main
          className="md:flex-1 px-1 py-1 overflow-y-auto "
          style={{ scrollbarWidth: "none" }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className="lg:flex items-start justify-between border-b py-2 border-gray-300 hover:bg-gray-50 cursor-pointer relative"
            >
              <div className="w-full lg:w-1/4">
                <div className="flex justify-between ">
                  <p
                    className={
                      String(msg.Read) === "false"
                        ? "font-bold text-sm"
                        : "text-gray-400 font-semibold text-sm"
                    }
                  >
                    {msg.From?.Name || "Unknown"}
                  </p>
                  <p
                    className={
                      String(msg.Read) === "false"
                        ? " text-xs md:hidden"
                        : "text-gray-400  text-xs md:hidden"
                    }
                  >
                    {new Date(msg.Created).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                {msg.To?.map((add, ind) => (
                  <div>
                    <p
                      key={ind}
                      className={
                        String(msg.Read) === "false"
                          ? "text-xs truncate"
                          : "text-gray-500 text-xs truncate"
                      }
                    >
                      To: {add.Address}
                    </p>
                  </div>
                ))}
              </div>

              <div className="w-full lg:w-2/4 ">
                <p
                  className={`${
                    String(msg.Read) === "false"
                      ? "font-bold text-sm"
                      : "text-gray-500 font-semibold text-sm"
                  } clamp-1`}
                >
                  {msg.Subject}
                </p>
                <p
                  className={`text-xs  ${
                    String(msg.Read) === "false" ? "" : "text-gray-400"
                  } clamp-1`}
                >
                  {msg.Snippet}
                </p>
              </div>

              <div className="w-1/12 lg:flex justify-end items-start space-x-6 hidden ">
                <p
                  className={
                    String(msg.Read) === "false"
                      ? "text-xs text-gray-800"
                      : "text-gray-400 text-xs"
                  }
                >
                  {(msg.Size / 1024).toFixed(1)} KB
                </p>
              </div>

              <div className="w-1/12 lg:flex justify-end items-start space-x-6 hidden ">
                <p
                  className={
                    String(msg.Read) === "false"
                      ? "text-xs text-gray-800"
                      : "text-gray-400 text-xs"
                  }
                >
                  {formatDistanceToNow(new Date(msg.Created), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </div>
          ))}
        </main> */}

        <main
          className="md:flex-1 px-1 py-1 overflow-y-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {filteredMailbox.map((msg, index) => (
            <MessageRow key={index} msg={msg} />
          ))}
        </main>
      </div>
    </div>
  );
};

export default Header;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  EyeOff,
  Trash,
  FileDown,
  ChevronDown,
  CornerDownLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const MessageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState([]);
  const [detailedMsg, setDetailedMsg] = useState([]);
  const [activeTab, setActiveTab] = useState("HTML");

  // https://znginx.perisync.work/5pquFobQ/api/v1/messages/${id}

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const res = await axios.get(`/api/v1/messages`);
        setMessage(res.data.messages);
        console.log(res.data.messages);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    fetchMessage();
  }, [id]);

  useEffect(() => {
    const fetchDetailedMessage = async () => {
      try {
        const res = await axios.get(`/api/v1/message/${id}`);
        setDetailedMsg(res.data || "no");
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    fetchDetailedMessage();
  }, [id]);

  const handleClick = (msgId) => {
    navigate(`/message/${msgId}`);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (!message) return <div className="p-4">Loading...</div>;

  return (
    <div className="">
      <header className="bg-[#2c3e50] text-white sm:flex items-center px-3 lg:py-1 py-2 sticky z-50 top-0 hidden ">
        <div
          className="relative px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all flex-shrink-0 lg:hidden mr-3"
          onClick={() => navigate("/")}
        >
          <CornerDownLeft size={17} className="absolute  top-3 left-2" />
          <button className=" bg-transparent border-white ml-7 cursor-pointer">
            Back
          </button>
        </div>
        <div
          className="lg:flex items-center w-[34%] gap-2 hidden"
          onClick={() => navigate("/")}
        >
          <img
            src="https://mailpit.perisync.work/mailpit.svg"
            alt="Mailpit Logo"
            className="w-9 h-12"
          />
          <span className="font-semibold text-xl text-white/80 hidden sm:block hover:text-white cursor-pointer">
            Mailpit
          </span>
        </div>

        <div className="flex justify-between w-full items-center space-x-4">
          <div className="flex gap-3">
            <div className="relative px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all flex-shrink-0">
              <EyeOff size={17} className="absolute  top-3 left-2" />
              <button className=" bg-transparent border-white ml-7 cursor-pointer">
                Mark unread
              </button>
            </div>

            <div className="relative px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all">
              <Trash size={17} className="absolute top-3 left-2" />
              <button className=" bg-transparent   border-white ml-6 cursor-pointer transition duration-300">
                Delete
              </button>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="relative flex px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all">
              <FileDown size={17} className="absolute top-3 left-2" />
              <button className="cursor-pointer bg-transparent  border-white  ml-6 hover:text-gray-800 transition duration-300">
                Download
              </button>
              <ChevronDown size={18} className="mt-1" />
            </div>

            <div className="flex items-center space-x-1">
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
          </div>
        </div>
      </header>

      <header className="bg-[#2c3e50] text-white items-center px-3 lg:py-1 py-2 sticky z-50 top-0 sm:hidden ">
        <div className="flex justify-between">
          <div className="flex ">
            <div
              className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer mr-6"
              onClick={() => navigate("/")}
            >
              <CornerDownLeft size={17} className="cursor-pointer" />
            </div>

            <div className="flex gap-2">
              <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer">
                <EyeOff size={17} className="cursor-pointer" />
              </div>
              <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer">
                <Trash size={17} className="cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="flex">
            <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer mr-6">
              <FileDown size={17} className="cursor-pointer" />
            </div>

            <div className="flex gap-2">
              <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer">
                <ChevronLeft size={17} className="cursor-pointer" />
              </div>
              <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer">
                <ChevronRight size={17} className="cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex ">
        <main className="px-3">
          <div
            className="border mb-2 mt-2 px-3 rounded-md py-2 border-gray-300 lg:flex justify-between w-[98%] hidden cursor-pointer hover:bg-gray-50"
            onClick={() => navigate("/")}
          >
            <div className="flex gap-3">
              <CornerDownLeft
                size={18}
                className="text-gray-600 flex translate-y-1"
              />
              <button className="text-gray-600 cursor-pointer">
                Return to Home
              </button>
            </div>
            <p className="text-gray-600">{message.length}</p>
          </div>

          {/* {API 1} */}
          <div
            className="py-1 w-[98%] overflow-y-auto border-l border-r border-gray-300 hidden lg:block"
            style={{ scrollbarWidth: "none" }}
          >
            {message.map((msg, index) => (
              <div
                className="px-3 py-2 mb-2 border-b border-gray-300 hover:bg-gray-50 cursor-pointer"
                key={index}
                onClick={() => handleClick(msg.ID)}
              >
                <div className={`w-full`}>
                  <div className="flex justify-between">
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? "font-bold text-xs"
                          : "text-gray-400 font-semibold text-xs"
                      }
                    >
                      {msg.From?.Name || "Unknown"}
                    </p>
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? " text-xs"
                          : "text-gray-400 text-xs"
                      }
                    >
                      {new Date(msg.Created).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {msg.To?.map((add, ind) => (
                    <div key={ind}>
                      <p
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

                <div>
                  {" "}
                  <p
                    className={`${
                      String(msg.Read) === "false"
                        ? "font-bold text-xs"
                        : "text-gray-500 font-semibold text-xs"
                    } clamp-1`}
                  >
                    {msg.Subject}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* main content */}
        <div className="flex gap-20 mt-4">
          <div className="text-sm">
            <div className="flex gap-24">
              <p className="mb-2">From</p>

              <h3 className="mb-1">{detailedMsg.From?.Name || "Unknown"}</h3>
            </div>
            <div className="flex  gap-28">
              <p className="mb-2">To</p>

              {detailedMsg?.To?.map((det, i) => (
                <div key={i}>
                  <h2 className="mb-1">{det?.Address}</h2>
                </div>
              ))}
            </div>
            <div className="flex  gap-13">
              <p className="mb-2">Return-Path</p>

              <p className="mb-1">{detailedMsg.ReturnPath}</p>
            </div>
            <div className="flex  gap-20">
              <p className="mb-2">Subject</p>

              <p className="font-bold text-lg mb-1">{detailedMsg.Subject}</p>
            </div>
            <div className="flex  gap-24">
              <p className="mb-2">Date</p>
              <p className="mb-1">
                {new Date(detailedMsg.Date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="flex  gap-25">
              <p className="mb-2">Tags</p>

              <p className="text-gray-400">
                {detailedMsg.Tag || "Add tags..."}
              </p>
            </div>
            {/* {HTML tabs} */}

            <div className="mt-6">
              {/* Tabs */}
              <div className="flex border-b border-gray-300 space-x-6">
                {[
                  "HTML",
                  "HTML Source",
                  "Text",
                  "Headers",
                  "Raw",
                  "HTML Check",
                  "Link Check",
                ].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-2 px-4 -mb-[1px] font-medium text-md border rounded-t-md transition-all cursor-pointer duration-200 ${
                      activeTab === tab
                        ? "border-gray-300 border-b text-black font-semibold"
                        : "border-transparent text-gray-500 hover:text-black hover:border-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="mt-6 bg-white p-6 rounded-md border border-gray-200 shadow-sm flex justify-center">
                {activeTab === "HTML" && (
                  <div className="w-48 text-center border">
                    <h2 className="text-xl font-semibold mb-2">HTML View</h2>
                    <div /> {detailedMsg.Text}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageDetail;

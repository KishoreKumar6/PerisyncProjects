import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import MessageRow from "./MessageRow";

const MessageDetail = () => {
  const { id } = useParams();
  const [message, setMessage] = useState(null);

  // https://znginx.perisync.work/5pquFobQ/api/v1/messages/${id}

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const res = await axios.get(
          `/api/v1/messages/${id}`
         
        );
        setMessage(res.data.messages);
        console.log(res.data.messages);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    fetchMessage();
  }, [id]);

  if (!message) return <div className="p-4">Loading...</div>;

  return (
    <div className="">
      <header className="bg-[#2c3e50] text-white flex justify-between items-center px-3 py-1">
        <div className="flex items-center">
          <div className="text-2xl font-semibold">Mailpit</div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="bg-transparent text-white border border-white px-4 py-2 rounded-md hover:bg-white hover:text-gray-800 transition duration-300">
            Mark unread
          </button>
          <button className="bg-transparent text-white border border-white px-4 py-2 rounded-md hover:bg-white hover:text-gray-800 transition duration-300">
            Delete
          </button>
          <button className="bg-transparent text-white border border-white px-4 py-2 rounded-md hover:bg-white hover:text-gray-800 transition duration-300">
            Download
          </button>
          <div className="flex items-center space-x-1">
            <button className="text-white hover:text-gray-400 transition duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M16 3v3h-2V3h-4v3H8V3H6v18h2v-3h4v3h4v-3h2V3z" />
              </svg>
            </button>
            <button className="text-white hover:text-gray-400 transition duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M19 12l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main
        className="md:flex-1 px-1 py-1 overflow-y-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {message.map((msg, index) => (
          <MessageRow key={index} msg={msg} />
        ))}
      </main>
    </div>
  );
};

export default MessageDetail;

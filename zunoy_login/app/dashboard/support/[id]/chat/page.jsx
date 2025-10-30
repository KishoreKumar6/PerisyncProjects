"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useParams } from "next/navigation";

const chat = () => {
  const [textAreaBox, setTextArea] = useState("");
  console.log(textAreaBox, "box");
  const [data, setData] = useState("");
  const { id } = useParams();

  const handleFetch = async () => {
    try {
      const token = Cookies.get("cookie-test");
      console.log("token", token);

      const res = await axios.get(
        `https://dev-api.zunoy.com/api/v1/support/ticket/comments?ticketId=${id}&page=1&size=25`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setData(res.data);

      console.log(res.status);
    } catch (error) {
      console.log("Failed to fetch data", error.message);
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const handlePost = async () => {
    try {
      const token = Cookies.get("cookie-test");

      const formData = new FormData();
      formData.append("ticketId", id);
      formData.append("comment", textAreaBox);

      const res = await axios.post(
        `https://dev-api.zunoy.com/api/v1/support/comment`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setTextArea("");
      handleFetch();
    } catch (error) {
      console.log("Failed to fetch data", error.message);
    }
  };

  return (
    <div>
      <div className="mt-5 border border-gray-300 rounded-md">
        <div className="w-full">
          <div className="border-b py-7 px-3 border-gray-300"></div>
          <textarea
            type="textarea"
            className="w-full focus:outline-none h-30 px-5 py-4"
            placeholder="Type here..."
            value={textAreaBox}
            onChange={(e) => setTextArea(e.target.value)}
          ></textarea>
          <div className="border-t flex justify-end py-2 px-3 border-gray-300">
            <button
              className="bg-[#0a66c2] font-bold px-5 py-2 text-white rounded-md hover:bg-blue-900 hover:cursor-pointer"
              onClick={() => handlePost()}
            >
              Post
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 border border-gray-300 rounded-md">
        <div className="border-b py-4 border-gray-300">
          <p className="text-lg font-semibold px-4">Chart History</p>
        </div>
        <div>
          <div className="px-5 py-3 ">
            {data?.data?.map((item, i) => (
              <div key={i} className="flex gap-5 mt-4">
                <div>
                  <img
                    src={item.profilePic}
                    className="w-14 rounded-full"
                    alt="profilePic"
                  />
                </div>
                <div>
                  <div className="flex gap-4 w-full">
                    <div className="font-semibold">{item.name}</div>
                    <span className="text-xs text-gray-500 translate-y-1.5">
                      {" "}
                      {new Date(item.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                      })}
                    </span>
                  </div>
                  <div>{item.comment}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default chat;

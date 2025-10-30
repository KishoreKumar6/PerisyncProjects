"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";

const page = () => {
  const { id } = useParams();
  const [data, setData] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleFetch = async () => {
      try {
        const token = Cookies.get("cookie-test");
        console.log("token", token);

        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/support/ticket?id=${id}`,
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
    handleFetch();
  }, []);

  return (
    <div>
      <div className="mt-3 max-w-7xl mx-auto">
        <div>
          <div className="border mt-5 w-full border-gray-300 rounded-md ">
            <div className="text-xl font-bold px-3 py-5 border-b border-gray-300">
              Ticket details
            </div>
            <div className="grid grid-cols-2 px-3 py-3">
              <div>
                <div className="font-bold border-b border-gray-300 py-4">
                  Ticket No
                </div>
                <div className="font-bold border-b border-gray-300 py-4">
                  Category
                </div>
                <div className="font-bold border-b border-gray-300 py-4">
                  Product/Service
                </div>
                <div className="font-bold border-b border-gray-300 py-4">
                  Description
                </div>
                <div className="font-bold border-b border-gray-300 py-4">
                  Priority
                </div>
                <div className="font-bold py-4">Raised At</div>
              </div>
              <div>
                <div className=" border-b border-gray-300 py-4">
                  {data.ticketNum || "-"}
                </div>
                <div className=" border-b border-gray-300 py-4">
                  {data.category || "-"}
                </div>
                <div className=" border-b border-gray-300 py-4">
                  {data?.product?.name || "-"}
                </div>
                <div className=" border-b border-gray-300 py-4">
                  {data.description || "-"}
                </div>
                <div className=" border-b border-gray-300 py-4">
                  <label className="border border-gray-300 px-3 py-1 rounded-xl">
                    {data.priority || "-"}
                  </label>
                </div>
                <div className=" py-4">
                  {new Date(data.createdAt).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "numeric",
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;

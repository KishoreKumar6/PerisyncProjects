"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
const page = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [data, setData] = useState("");
  const [size, setSize] = useState(5);
  const [page, setPage] = useState(1);
  const router = useRouter();
  const [status, setStatus] = useState("");
  const tabs = ["All", "Open", "In-progress", "Closed"];

  useEffect(() => {
    const handleFetch = async () => {
      try {
        const token = Cookies.get("cookie-test");
        console.log("token", token);

        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/support/tickets?page=${page}&size=${size}&status=${activeTab.toLowerCase()}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(res.data);

        const status = await axios.get(
          `https://dev-api.zunoy.com/api/v1/support/tickets/statusCount`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setStatus(status.data);

        console.log(res.status);
      } catch (error) {
        console.log("Failed to fetch data", error.message);
      }
    };
    handleFetch();
  }, [activeTab, size, page]);

  const handleNext = () => {
    if (page < 3) {
      setPage((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (1 < page) {
      setPage((prev) => prev - 1);
    }
  };

  console.log(activeTab, "activetab");
  console.log(status, "status");
  return (
    <div className="px-7 mt-3 max-w-7xl mx-auto">
      <div className="flex justify-between">
        <h1 className="font-bold text-3xl">Support Tickets</h1>
        <button
          className="border-blue-500 border text-blue-600 px-3 rounded-lg hover:bg-blue-50 hover:cursor-pointer"
          onClick={() => router.push("/dashboard/support/new-ticket")}
        >
          Create ticket
        </button>
      </div>

      <div className="border border-gray-300 rounded-md mt-5">
        <div className="flex gap-10 border-b border-gray-300">
          {tabs.map((tab, i) => (
            <div
              key={i}
              onClick={() => setActiveTab(tab)}
              className={`flex hover:cursor-pointer items-center gap-3 text-black hover:text-blue-500 py-3 px-4 ${
                activeTab === tab
                  ? "border-b-2 border-blue-600 text-blue-500"
                  : "text-gray-500"
              }`}
            >
              {tab}{" "}
              <span className="ml-2 px-2 text-xs py-1 bg-gray-100 rounded-full">
                {tab === "All"
                  ? status.all
                  : tab === "Open"
                  ? status.open
                  : tab === "Closed"
                  ? status.closed
                  : tab === "In-progress"
                  ? status.inProgress
                  : ""}
              </span>
            </div>
          ))}
        </div>
        <div>
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-3 px-3">No</th>
                <th>Product</th>
                <th>Created At</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data?.data?.map((item, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-300 hover:bg-gray-50 last:border-none"
                  onClick={() =>
                    router.push(`/dashboard/support/${item.id}/overview`)
                  }
                >
                  <td className="py-4 text-left px-3">
                    {item.ticketNum}
                    <div className="text-xs text-gray-500">{item.priority}</div>
                  </td>
                  <td>{item.product.name}</td>
                  <td>
                    {new Date(item.createdAt).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "numeric",
                    })}
                  </td>
                  <td>
                    <div
                      className={`px-3 w-fit rounded-2xl py-1 ${
                        item.status === "open"
                          ? "border border-red-500 text-red-500"
                          : "border border-green text-green-500"
                      }`}
                    >
                      {item.status}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-3 border-t border-gray-300 py-5 flex justify-end mr-7">
            <div className="flex gap-5 text-gray-600">
              Rows per page:{" "}
              <select className="" onChange={(e) => setSize(e.target.value)}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={30}>50</option>
              </select>
              <span>
                {page} - {data?.data?.length} of {data?.total}
              </span>
              <span className="cursor-pointer px-1 hover:bg-gray-100 rounded-full py-1">
                <ChevronLeft size={18} onClick={() => handleBack()} />
              </span>
              <span className="cursor-pointer px-1 hover:bg-gray-100 rounded-full py-1">
                <ChevronRight size={18} onClick={() => handleNext()} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;

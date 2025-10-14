import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  EllipsisVertical,
  Copy,
  FileChartColumnIncreasing,
  FileText,
  Folder,
  BookOpenText,
  CirclePause,
  Trash,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FormsDashboard() {
  const [data, setData] = useState([]);
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeActionId, setActiveActionId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA1MDk1NDMsImlhdCI6MTc2MDMyOTU0M30.bsZ-2SFqKbQjwVSNiCo7MQcTqykiQyDSWXqCVGPKH0p_jsTT76hF30eeyDoiKAMKci8xmSjziaXkdICw8XlK1g";

      try {
        const res = await axios.get(
          "https://dev-api.zunoy.com/api/v1/zf/project?id=322",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(res.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchList = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA1MDk1NDMsImlhdCI6MTc2MDMyOTU0M30.bsZ-2SFqKbQjwVSNiCo7MQcTqykiQyDSWXqCVGPKH0p_jsTT76hF30eeyDoiKAMKci8xmSjziaXkdICw8XlK1g";

      try {
        const res = await axios.get(
          "https://dev-api.zunoy.com/api/v1/zf/project/322/form/list?page=1&size=10&search=&active=&tags=&filter=0",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setLists(res.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, []);

  const handleAction = (id) => {
    setActiveActionId((prevId) => (prevId === id ? null : id));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        Loading...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600">
        No data found.
      </div>
    );
  }

  const filteredList = lists?.data?.filter((list) => {
    const matchesSearch = list.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (activeTab === "All") return matchesSearch;
    if (activeTab === "Active") return list.active && matchesSearch;
    if (activeTab === "Inactive") return !list.active && matchesSearch;
    return true;
  });

  return (
    <div className="p-8 min-h-screen w-full mx-auto max-w-7xl h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold text-gray-800">Forms</h1>
          <a
            href="#"
            className="text-blue-600 text-sm font-medium hover:underline"
          >
            Info
          </a>
        </div>
        <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer transition-all">
          Add Form <Plus size={18} />
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 ">
        <div className="bg-white rounded-lg border border-gray-200 p-5 flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-lg">
            <FileText className="text-green-500" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Forms</p>
            <h2 className="text-2xl font-semibold">
              {data?.totalForms || "0"}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-5 flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-lg">
            <FileChartColumnIncreasing className="text-yellow-500" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">
              Total Submissions
            </p>
            <h2 className="text-2xl font-semibold">
              {data?.totalSubmission || "0"}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-5 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Folder className="text-blue-400" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">
              Total File Storage
            </p>
            <h2 className="text-2xl font-semibold">{data.fileSize || "0"}</h2>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border relative py-2 border-gray-200 rounded-md">
        <div className="flex border-b border-gray-200 mb-4">
          {["All", "Active", "Inactive"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative cursor-pointer px-5 py-2 text-sm font-medium transition-colors duration-200 ease-in-out ${
                activeTab === tab
                  ? "text-blue-600 after:absolute after:bottom-0 hover:cursor-pointer after:left-0 after:h-[2px] after:w-full after:bg-blue-600"
                  : "text-gray-500 hover:text-gray-700 hover:cursor-pointer"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="md:flex space-y-3 lg:space-y-0 gap-4 items-center mb-4 px-6">
          <input
            type="text"
            placeholder="Search forms by name"
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-2/3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select className="border cursor-pointer border-gray-300 rounded-lg px-4 w-full md:w-1/5 py-3 text-gray-700">
            <option>All</option>
            <option>Submission Only</option>
            <option>No Submission yet</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-4 py-3 w-full md:w-1/5 text-gray-700">
            <option>Select tags</option>
          </select>
        </div>

        {/* Table */}
        {filteredList && filteredList.length > 0 ? (
          <div className="bg-white overflow-x-auto ">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-3 px-4">Form Name</th>
                  <th className="py-3 px-4">Form URL</th>
                  <th className="py-3 px-4">Submissions</th>
                  <th className="py-3 px-4">Last Submitted At</th>
                  <th className="py-3 px-4">Tags</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.map((list, i) => (
                  <tr
                    key={i}
                    className="border-t  cursor-pointer border-gray-200 hover:bg-gray-50 transition-all text-gray-700"
                    onClick={() => navigate(`/view/${list.id}`)}
                  >
                    <td className="py-3 px-4 font-medium flex flex-col">
                      <span>{list?.name}</span>
                      <span className="bg-green-100 text-green-600 text-xs w-fit px-2 py-1 rounded-full mt-1">
                        {list?.active ? "Active" : "Not Active"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className="hover:cursor-pointer hover:underline"
                          onClick={() =>
                            navigator.clipboard.writeText(list.key)
                          }
                        >
                          {list.key}
                        </span>
                        <Copy
                          size={16}
                          className="cursor-pointer text-gray-500 hover:text-gray-700"
                          onClick={() =>
                            navigator.clipboard.writeText(list.key)
                          }
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="bg-orange-400 text-white px-3 py-2 rounded-full font-semibold text-sm">
                        {list?.total}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {list.lastSubmittedAt
                        ? `${new Date(list.lastSubmittedAt).toLocaleString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              hour: "numeric",
                              minute: "numeric",
                            }
                          )}`
                        : "no submissions yet"}
                    </td>
                    <td className="py-3 px-4">
                      <button>
                        {list.tags && list.tags.length > 0 ? (
                          list.tags.map((tag, i) => (
                            <div
                              key={i}
                              className="text-blue-600 border rounded-full px-3 py-1 text-sm"
                            >
                              {tag}
                            </div>
                          ))
                        ) : (
                          <div className="border rounded-full px-3 py-1 text-sm text-gray-500">
                            None
                          </div>
                        )}
                      </button>
                    </td>
                    {/* <td className="py-3 px-4 text-center">
                      <MoreVertical className="text-gray-500 cursor-pointer" />
                    </td> */}
                    <td className="">
                      <div className="hover:bg-gray-300  w-fit py-1 cursor-pointer mx-auto rounded-full px-1">
                        <EllipsisVertical
                          size={18}
                          className="text-gray-500 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAction(list.id);
                          }}
                        />
                      </div>
                      <div className="z-50 absolute right-2">
                        {activeActionId === list.id && (
                          <div className="h-50 border text-left px-2 py-2 rounded bg-white border-gray-200 w-30">
                            <div
                              className="hover:bg-gray-100 flex gap-2 items-center py-1 px-1 cursor-pointer"
                              onClick={() => navigate(`/view/${list.id}`)}
                            >
                              <BookOpenText size={18} /> View
                            </div>
                            <div className="hover:bg-gray-100 py-1 flex gap-2 items-center  px-1 cursor-pointer mt-2">
                              <CirclePause size={18} /> Deactive
                            </div>

                            <div className="hover:bg-gray-100 flex gap-2 items-center mt-2 py-1 px-1 cursor-pointer">
                              <Copy size={18} />
                              Clone
                            </div>
                            <div className="hover:bg-gray-100 mt-2 flex gap-2 items-center py-1 px-1 cursor-pointer">
                              <Trash size={18} /> Delete
                            </div>
                          </div>
                        )}
                      </div>
                    </td>{" "}
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-end gap-3 border-t border-gray-200 items-center p-4 text-sm text-gray-500">
              <span>Rows per page: 10</span>
              <span>
                1 - {filteredList.length} of {filteredList.length}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col text-center items-center py-10 justify-center">
            <img
              src="https://dev-formapi.zunoy.com/images/no-data.svg"
              className="w-52 mb-4"
              alt="No Data"
            />
            <p className="text-gray-500">No {activeTab} Forms Found</p>
          </div>
        )}
      </div>
    </div>
  );
}

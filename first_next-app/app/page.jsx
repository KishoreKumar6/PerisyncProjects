// import React from "react";
// import EventCards from "../component/EventCards";
// import Link from "next/link";

// // const BASE_URL = process.env.BASE_URL;

// const Home = async () => {
//   const events = [
//     {
//       image:
//         "https://c8.alamy.com/comp/W3MC06/event-management-concept-event-management-flowchart-event-management-related-items-mixed-media-business-W3MC06.jpg",
//       title: "Event 1",
//       slug: "event-1",
//       location: "location-1",
//       date: "date-1",
//       time: "time-1",
//     },
//     {
//       image: "https://wallpaperaccess.com/full/11122242.jpg",
//       title: "Event 2",
//       slug: "event-2",
//       location: "location-2",
//       date: "date-2",
//       time: "time-2",
//     },
//   ];

//   // const response = await fetch(
//   //   `https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=392`
//   // );
//   // const { events } = await response.json();
//   return (
//     <div className="text-red-500 bg-gray-100">
//       Welcome of nextjs
//       <div>
//         <h1>Event Management</h1>
//         <ul>
//           {events.map((event) => (
//             <li key={event.title}>
//               <EventCards {...event} />
//             </li>
//           ))}
//         </ul>
//         <div>
//           <Link href="/dashboard">Dashboard</Link>
//         </div>
//         <div className="border px-3"><button>Navigate</button></div>
//       </div>
//     </div>
//   );
// };

// export default Home;
"use client";

import { useEffect, useState } from "react";
import {
  EllipsisVertical,
  Copy,
  BookOpenText,
  CirclePause,
  Trash,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

const Home = () => {
  const [data, setData] = useState([]);
  const [lists, setLists] = useState([]);
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [filter, setFilter] = useState(0);
  const [tags, setTags] = useState([]);
  const [fixTag, setFixTag] = useState("");
  const [activeActionId, setActiveActionId] = useState(null);
  const [size, setSize] = useState(5);
  const [page, setPage] = useState(1);

  const token =
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjE4MjQ0MzEsImlhdCI6MTc2MTY0NDQzMX0.B4098-KXF6RmKWIQzxQ9xynn6x617Ksk2IC7nKORoCMt2fKozYK46bS_XcNVVwZKtr_JjTuyZnTT3hBM6HX3Hw";

  useEffect(() => {
    const fetchData = async () => {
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
      }
    };
    fetchData();
  }, []);

  const activeValue =
    activeTab === "Active" ? true : activeTab === "Inactive" ? false : "";

  useEffect(() => {
    const fetchList = async () => {
      try {
        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form/list?page=${page}&size=${size}&search=${searchTerm}&active=${activeValue}&tags=${fixTag}&filter=${filter}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setLists(res.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchList();
  }, [activeTab, searchTerm, fixTag, filter, size, page]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://dev-api.zunoy.com/api/v1/zf/project/322/form/tags",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setTags(res.data || []);
        console.log("tag", tags);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleNext = () => {
    if (page < 2) {
      setPage((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (1 < page) {
      setPage((prev) => prev - 1);
    }
  };

  const tabs = ["All", "Active", "Inactive"];

  console.log(data, "data");
  console.log(activeTab);
  console.log(lists, "lists");
  console.log(tags, "tags");
  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold text-gray-800">Forms</h1>
          <a
            href="#"
            className="text-blue-600 text-md underline mt-2 font-medium hover:underline"
          >
            Info
          </a>
        </div>
        <button
          className="flex items-center gap-2 bg-[#0a66c2]  text-white px-4 py-2 rounded-lg hover:bg-blue-900 cursor-pointer transition-all"
          onClick={() => router.push("/forms/create")}
        >
          Add Form
        </button>
      </div>
      <div className="flex gap-5 justify-between">
        <div className="border w-full border-gray-300 rounded-md px-4 py-3">
          <p className="text-gray-500 text-sm font-medium">Total Forms</p>
          <h2 className="text-2xl font-semibold">{data?.totalForms || "0"}</h2>
        </div>
        <div className="border w-full border-gray-300 rounded-md px-4 py-3">
          <p className="text-gray-500 text-sm font-medium">Total Submissions</p>
          <h2 className="text-2xl font-semibold">
            {data?.totalSubmission || "0"}
          </h2>
        </div>
        <div className="border w-full border-gray-300 rounded-md px-4 py-3">
          <p className="text-gray-500 text-sm font-medium">
            Total File Storage
          </p>
          <h2 className="text-2xl font-bold">{data.fileSize || "0"} MB</h2>
        </div>
      </div>
      {/* tabs */}
      <div className="border w-full border-gray-300 mt-5 rounded-md">
        <div className="flex gap-5 border-b border-gray-300  mb-5">
          {tabs.map((tab, i) => (
            <div
              key={i}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-7 hover:cursor-pointer ${
                activeTab === tab
                  ? " border-b-2 border-blue-500 font-semibold"
                  : ""
              }`}
            >
              {tab}
            </div>
          ))}
        </div>
        <div className="flex gap-5 px-5">
          <input
            type="text"
            placeholder="Search forms by name"
            value={searchTerm}
            className="border w-full py-2 rounded-md border-gray-300 px-3"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="border w-1/2 py-2 rounded-md border-gray-300 px-3"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value={0}>All</option>
            <option value={1}>Submission Only</option>
            <option value={2}>No Submission Yet</option>
          </select>

          <select
            className="border w-1/2 py-2 rounded-md border-gray-300 px-3"
            onChange={(e) => setFixTag(e.target.value)}
          >
            <option value={""}>All</option>
            {tags?.map((tag, i) => (
              <option value={tag} key={i}>
                {tag}
              </option>
            ))}
          </select>
        </div>
        {/* Lists */}
        <div>
          <div className="mt-5 ">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr className="text-left">
                  <th className="px-3 py-3 shrink-0">Form Name</th>
                  <th className="px-3 py-3 shrink-0 ">Form Url</th>
                  <th className="px-3 py-3 shrink-0 min-w-40">Submissions</th>
                  <th className="px-3 py-3 shrink-0">Last Submitted At</th>
                  <th className="px-3 py-3 shrink-0">Tags</th>
                  <th className="px-3 py-3 shrink-0">Action</th>
                </tr>
              </thead>
              <tbody>
                {lists?.data?.map((list, i) => (
                  <tr
                    key={i}
                    className="border-t  cursor-pointer border-gray-200 hover:bg-gray-50 transition-all text-gray-700 text-left"
                    onClick={() => navigate(`/view/${list.id}`)}
                  >
                    <td className="py-3 px-4 font-medium flex flex-col">
                      <span>{list?.name}</span>
                      <span
                        className={`text-xs w-fit px-2 py-1 rounded-full mt-1 ${
                          list?.active
                            ? "bg-green-100 text-green-600 "
                            : "text-red-600 bg-red-100"
                        }`}
                      >
                        {list?.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className="hover:cursor-pointer hover:underline"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigator.clipboard.writeText(list.key);
                            toast.success("Copied successful!");
                          }}
                        >
                          {list.key}
                        </span>
                        <Copy
                          size={16}
                          className="cursor-pointer text-gray-500 hover:text-gray-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigator.clipboard.writeText(list.key);
                            toast.success("Copied successful!");
                          }}
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4">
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
                      <p className="text-xs">{list.lastSubmitted}</p>
                    </td>
                    <td className="py-3 px-4 group">
                      <button>
                        {list.tags && list.tags.length > 0 ? (
                          <div className="flex gap-2 ">
                            <div className="text-blue-600 border rounded-full px-3 py-1 text-sm">
                              {list.tags[0]}
                            </div>
                            {list.tags.length > 1 && (
                              <div className="text-blue-600 border rounded-full px-3 py-1 text-sm">
                                +{list.tags.length - 1}
                              </div>
                            )}
                            {list.tags.length > 1 && (
                              <div className=" absolute right-50 text-white mt-1 hidden group-hover:block bg-gray-800 shadow-md rounded-md p-2 z-10">
                                {list.tags.slice(1).map((item, index) => (
                                  <div
                                    key={index}
                                    className="text-sm text-white"
                                  >
                                    {item}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="border rounded-full px-3 py-1 text-sm text-gray-500">
                            None
                          </div>
                        )}
                      </button>
                    </td>
                    <td className="">
                      <div
                        className="hover:bg-gray-300  w-fit py-1 cursor-pointer mx-auto rounded-full px-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAction(list.id);
                        }}
                      >
                        <EllipsisVertical
                          size={18}
                          className="text-gray-500 cursor-pointer"
                        />
                      </div>
                      <div className="z-50 absolute right-2">
                        {activeActionId === list.id && (
                          <div className="h-45 border text-left px-2 py-2 rounded bg-white border-gray-200 w-35">
                            <div
                              className="hover:bg-gray-100 flex gap-2 items-center py-1 px-1 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/view/${list.id}`);
                              }}
                            >
                              <BookOpenText size={18} /> View
                            </div>
                            <div
                              className="hover:bg-gray-100 py-1 flex gap-2 items-center  px-1 cursor-pointer mt-2"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPendingStatus(!list.active);
                                setShowConfirmModal(true);
                              }}
                            >
                              <CirclePause size={18} />
                              {list.active ? "DeActivate" : "Activate"}
                            </div>
                            {showConfirmModal && (
                              <div className="fixed inset-0 bg-black/50 bg-opacity-30 flex items-center  justify-center z-50">
                                <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
                                  <h2 className="text-lg font-semibold mb-4">
                                    Confirmation
                                  </h2>
                                  <p className="mb-2 font-bold text-gray-600">
                                    Would you like to{" "}
                                    {pendingStatus ? "activate" : "deactivate"}{" "}
                                    this form?
                                  </p>
                                  <p className="mb-6">{list.name}</p>
                                  <div className="flex justify-end gap-4">
                                    <button
                                      className="px-4 py-2  rounded-lg hover:bg-gray-100 cursor-pointer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setShowConfirmModal(false);
                                      }}
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      className={`px-4 py-2 rounded-lg ${
                                        pendingStatus
                                          ? "bg-green-600 hover:bg-green-700 text-white cursor-pointer"
                                          : "bg-red-500 hover:bg-red-600 font-semibold text-white cursor-pointer"
                                      }`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleActive(list.active, list.id);
                                        setShowConfirmModal(false);
                                      }}
                                    >
                                      {pendingStatus
                                        ? "Activate"
                                        : "Deactivate"}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}

                            <div
                              className="hover:bg-gray-100 flex gap-2 items-center mt-2 py-1 px-1 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                            >
                              <Copy size={18} />
                              Clone
                            </div>
                            <div
                              className="hover:bg-gray-100 mt-2 flex gap-2 items-center py-1 px-1 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteModal(true);
                              }}
                            >
                              <Trash size={18} /> Delete
                            </div>

                            {deleteModal && (
                              <div className="fixed inset-0 bg-black/50 bg-opacity-30 flex items-center  justify-center z-50">
                                <div className="bg-white rounded-lg shadow-lg max-w-xl w-full">
                                  <h2 className="text-xl font-bold mb-4 border-b py-3 px-6 border-gray-300">
                                    Confirm Deletion
                                  </h2>
                                  <p className="mb-2 px-6">
                                    This action cannot be undone. Once deleted,
                                    the item will be permanently removed from
                                    your account. Are you sure you want to
                                    proceed?
                                  </p>
                                  <div className="flex justify-end gap-4 px-6 py-3">
                                    <button
                                      className="px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setDeleteModal(false);
                                      }}
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      className="bg-red-500 text-white px-3 rounded-lg font-semibold cursor-pointer hover:bg-red-600"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        deleteData(list.id);
                                        setDeleteModal(false);
                                      }}
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </td>{" "}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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
              {page} - {lists?.data?.length} of {lists?.total}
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
  );
};

export default Home;

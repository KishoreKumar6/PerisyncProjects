import React, { useEffect, useState } from "react";
import axios from "axios";
import { EllipsisVertical, ChevronLeft, ChevronRight, Pin } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function TalentProfiles() {
  const tabs = ["All", "Published", "UnPublished"];

  const [blogs, setBlogs] = useState([]);
  const [activeTab, setActiveTab] = useState("All");

  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeActionId, setActiveActionId] = useState(null);
  const navigate = useNavigate();

  console.log("activve id", activeActionId);

  const totalPages = 2;
  console.log("currentpage", currentPage);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const token = localStorage.getItem("hyqooToken");
        const res = await axios.get(
          `https://hyqoo.perisync.work/api/v1/hq/blog/list`,
          {
            params: {
              size: 100,
              page: currentPage,
              category: "",
            },
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setBlogs(res.data.data || []);

        console.log(res.data.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, [currentPage]);

  const handleNxt = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const handleBack = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  const handleAction = (id) => {
    setActiveActionId((prevId) => (prevId === id ? null : id));
  };

  const handlePublish = async (id, currentPublishState) => {
    try {
      const token = localStorage.getItem("hyqooToken");

      const response = await axios.get(
        `https://hyqoo.perisync.work/api/v1/hq/blog/publish?id=${id}&active=${currentPublishState}`,

        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(
        !currentPublishState
          ? "Profile Publsihed Successfully!"
          : "Profile UnPublsihed Successfully!"
      );

      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === id ? { ...blog, published: !currentPublishState } : blog
        )
      );

      setActiveActionId(null);
    } catch (error) {
      console.error("Error toggling publish:", error);
      toast.error("Failed to toggle publish.");
    }
  };

  const handlePin = async (id, currentPinState) => {
    try {
      const token = localStorage.getItem("hyqooToken");

      const response = await axios.get(
        `https://hyqoo.perisync.work/api/v1/hq/blog/pin/toggle?id=${id}&active=${currentPinState}`,

        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(
        !currentPinState
          ? "Profile Pinned Successfully!"
          : "Profile UnPinned Successfully!"
      );

      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === id ? { ...blog, pinned: !currentPinState } : blog
        )
      );

      setActiveActionId(null);
    } catch (error) {
      console.error("Error toggling pin:", error);
      toast.error("Failed to toggle pin.");
    }
  };

  //   const handleMark = async (id, currentPinState) => {
  //     try {
  //       const token = localStorage.getItem("hyqooToken");

  //       const response = await axios.get(
  //         `https://hyqoo.perisync.work/api/v1/hq/blog/publish?id=${id}&active=${currentPinState}`,

  //         {
  //           headers: { Authorization: `Bearer ${token}` },
  //         }
  //       );

  //       toast.success(
  //         !currentPinState
  //           ? "Profile Pinned Successfully!"
  //           : "Profile UnPinned Successfully!"
  //       );

  //       setBlogs((prev) =>
  //         prev.map((blog) =>
  //           blog.id === id ? { ...blog, pinned: !currentPinState } : blog
  //         )
  //       );

  //       setActiveActionId(null);
  //     } catch (error) {
  //       console.error("Error toggling publish:", error);
  //       toast.error("Failed to toggle publish.");
  //     }
  //   };

  console.log("blogs", blogs);

  // https://hyqoo.perisync.work/api/v1/hq/talent/blog?email=adithyakapoor@gmail.com

  return (
    <div className="mx-4 2xl:w-[78%] lg:[90%] w-[93%] lg:mt-0 lg:mx-auto">
      <div className=" bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-6 flex justify-between  items-center">
          <h2 className="text-lg font-semibold">Blog List</h2>
          <button className="bg-orange-600 shadow-lg font-semibold hover:bg-orange-700 cursor-pointer text-white px-4 py-2 rounded-md">
            <NavLink to="/dashboard/blog/create">Create Blog</NavLink>{" "}
          </button>
        </div>
        {/* Tabs */}
        <div
          className="flex overflow-auto space-x-8 border-t border-b border-gray-200 mt-2 pt-2"
          style={{ scrollbarWidth: "none" }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-8 text-md  shrink-0 cursor-pointer font-medium ${
                activeTab === tab
                  ? "text-orange-500 border-b-2 border-orange-500"
                  : "text-gray-600 hover:text-orange-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-gray-500 text-center mt-50">Loading blogs...</p>
        ) : (
          <div>
            <div
              className="max-w-[800]  overflow-x-auto lg:max-w-full overflow-y-auto max-h-[540px]"
              style={{ scrollbarWidth: "none" }}
            >
              <table className="min-w-full text-sm">
                <thead className="border-t overflow-y-auto border-gray-200">
                  <tr className="overflow-y-auto">
                    <th className="px-8 py-2 text-left border-r border-gray-200">
                      ID
                    </th>
                    <th className="px-8 py-2 min-w-25 text-left border-r border-gray-200">
                      {/* Lock */}
                    </th>
                    <th className="px-4 py-2 min-w-70 max-w-75  text-left border-l border-gray-200">
                      Title
                    </th>
                    <th className="px-4 py-2 min-w-50 text-left border-l border-gray-200">
                      Category
                    </th>
                    <th className="px-4 py-2 min-w-40 text-left border-l border-gray-200 ">
                      Published
                    </th>
                    <th className="px-4 py-2 min-w-50 text-left border-l border-gray-200">
                      Last Updated At
                    </th>
                    <th className="px-4 py-4  min-w-50 text-left border-l border-gray-200">
                      Last Published At
                    </th>

                    <th className="px-4 py-4 text-center min-w-30  border-l border-gray-200">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((blog, idx) => {
                    const basic = blog;
                    console.log("basic", basic);
                    return (
                      <tr
                        key={idx}
                        className="border-t overflow-y-auto last:border-b border-gray-200 hover:bg-gray-50 transition-all"
                      >
                        <td className="px-8 py-4">{basic.id}</td>
                        <td className="px-8 py-4">
                          {basic.pinned && (
                            <Pin size={18} className="text-orange-600" />
                          )}
                        </td>
                        <td className="px-4 py-4 max-w-75 min-w-70 flex items-center gap-3 truncate">
                          {basic.title}
                        </td>
                        <td className="px-4 py-4"> {blog.category}</td>
                        <td className="px-4 py-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              blog.published
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {blog.published ? "Yes" : "No"}
                          </span>
                        </td>
                        <td className="px-4 w-50 shrink-0 py-4 text-gray-600">
                          {new Date(blog.updatedAt).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "numeric",
                          })}
                        </td>
                        <td className="px-4 w-50 shrink-0 py-4 text-gray-600">
                          {new Date(blog.updatedAt).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "numeric",
                          })}
                        </td>
                        <td className="relative">
                          <div className="hover:bg-gray-300 relative w-fit py-1 cursor-pointer mx-auto rounded-full px-1">
                            <EllipsisVertical
                              size={18}
                              className="text-gray-500 cursor-pointer"
                              onClick={() => handleAction(basic.id)}
                            />
                          </div>
                          <div className="z-50 absolute right-2">
                            {activeActionId === basic.id && (
                              <div className="h-65 text-left border py-4 text-[115%] rounded bg-white border-gray-200 w-40">
                                <div className="hover:bg-gray-100 py-1 px-3 cursor-pointer">
                                  View
                                </div>
                                <div className="hover:bg-gray-100 py-1 px-3  cursor-pointer mt-2">
                                  Update
                                </div>

                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 px-3 cursor-pointer"
                                  onClick={() =>
                                    handlePublish(basic.id, blog.published)
                                  }
                                >
                                  {blog.published ? "UnPublished" : "Published"}
                                </div>

                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 px-3  cursor-pointer"
                                  onClick={() =>
                                    handlePin(basic.id, blog.pinned)
                                  }
                                >
                                  {blog.pinned ? "UnPinned" : "Pinned"}
                                </div>
                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 px-3 cursor-pointer"
                                  onClick={handlePin(basic.id, blog.featured)}
                                >
                                  {blog.featured
                                    ? "UnFeatured"
                                    : "Mark as Featured"}
                                </div>
                                <div className="hover:bg-gray-100 mt-2 py-1 px-3 cursor-pointer">
                                  Delete
                                </div>
                              </div>
                            )}
                          </div>
                        </td>{" "}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div>
              <div className="lg:flex border-t border-gray-200 items-center lg:justify-between">
                <div
                  colspan=""
                  className="py-6 px-5 flex justify-center text-md text-gray-500"
                >
                  Showing 1 to 100 of 137 entries
                </div>
                <div className="flex justify-center mb-4 lg:mb-0">
                  <div>
                    <div className="flex flex-wrap gap-2 px-6">
                      <button
                        class="px-3 py-2 rounded-md bg-gray-100 text-gray-600  hover:text-orange-600 hover:bg-orange-100 cursor-pointer"
                        onClick={handleBack}
                      >
                        <ChevronLeft size={18} />
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (pageNum) => (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`px-4 py-2 rounded-md cursor-pointer ${
                              currentPage === pageNum
                                ? "bg-orange-600 text-white"
                                : "bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600"
                            }`}
                          >
                            {pageNum}
                          </button>
                        )
                      )}
                      <button
                        class="px-3 py-2 rounded-md bg-gray-100 text-gray-600 hover:text-orange-600 hover:bg-orange-100 cursor-pointer"
                        onClick={handleNxt}
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* <div className="absolute bottom-7 lg">
        © 2025, Crafted by <strong>Perisync Technologies </strong> for{" "}
        <strong>Hyqoo</strong>{" "}
      </div> */}
    </div>
  );
}

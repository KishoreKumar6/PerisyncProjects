import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  EllipsisVertical,
  ChevronLeft,
  ChevronRight,
  Lock,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function TalentProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeActionId, setActiveActionId] = useState(null);
  const navigate = useNavigate();

  console.log("activve id", activeActionId);

  const totalPages = 6;
  console.log("currentpage", currentPage);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const token = localStorage.getItem("hyqooToken");
        const res = await axios.get(
          `https://hyqoo.perisync.work/api/v1/hq/talent/profile/list`,
          {
            params: {
              size: 10,
              page: currentPage,
            },
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProfiles(res.data.data || []);
      } catch (error) {
        console.error("Error fetching profiles:", error);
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

  console.log("profiles", profiles);

  const handleDelete = async (email) => {
    try {
      const token = localStorage.getItem("hyqooToken");

      const response = await axios.delete(
        `https://hyqoo.perisync.work/api/v1/hq/talent/profile`,
        {
          params: { email },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Profile Deleted Successfully!");
      setProfiles((prev) =>
        prev.filter((profile) => profile.basicInfo.emailId !== email)
      );

      console.log("Deleted successfully:", response.data);
    } catch (error) {
      console.error("Error deleting profile:", error);
    }
  };

  const handleUpdate = (id) => {
    navigate(`/dashboard/talent-profile/update/${id}`);
  };

  const handleLock = async (id, currentLockState) => {
    try {
      const token = localStorage.getItem("hyqooToken");

      const response = await axios.put(
        `https://hyqoo.periosync.work/api/v1/hq/talent/profile/toggle/lock`,
        {
          id,
          lock: !currentLockState,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(
        !currentLockState
          ? "Profile Locked Successfully!"
          : "Profile Unlocked Successfully!"
      );

      setProfiles((prev) =>
        prev.map((profile) =>
          profile.basicInfo.id === id
            ? { ...profile, accLock: !currentLockState }
            : profile
        )
      );

      setActiveActionId(null);
    } catch (error) {
      console.error("Error toggling lock:", error);
      toast.error("Failed to toggle lock.");
    }
  };

  const handlePublish = async (email, currentPublishState) => {
    console.log(currentPublishState);
    try {
      const token = localStorage.getItem("hyqooToken");

      const response = await axios.put(
        `https://hyqoo.perisync.work/api/v1/hq/talent/profile/toggle/publish`,
        {
          email: email,
          publish: !currentPublishState,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(
        !currentPublishState
          ? "Profile Published Successfully!"
          : "Profile UnPublished Successfully!"
      );

      // setProfiles((prev) =>
      //   prev.map((profile) =>
      //     profile.basicInfo.emailId === email
      //       ? { ...profile, publish: !currentPublishState }
      //       : profile
      //   )
      // );

      setProfiles((prev) =>
        prev.map((profile) =>
          profile.basicInfo.emailId === email
            ? { ...profile, publish: !currentPublishState }
            : profile
        )
      );

      setActiveActionId(null);
    } catch (error) {
      console.error("Error toggling publish:", error);
      toast.error("Failed to toggle publish.");
    }
  };

  // https://hyqoo.perisync.work/api/v1/hq/talent/profile?email=adithyakapoor@gmail.com
  // w-78

  return (
    <div className="mx-4 2xl:w-[78%] lg:[90%] w-[93%] lg:mt-0 lg:mx-auto">
      <div className=" bg-white rounded-lg border   border-gray-200">
        <div className="px-6 py-6 flex justify-between  items-center">
          <h2 className="text-lg font-semibold">Talent Profiles</h2>
          <div className="bg-orange-600 shadow-lg font-semibold hover:bg-orange-700 cursor-pointer text-white px-4 py-2 rounded-md">
            <NavLink to="/dashboard/talent-profile/create">
              Add New Profile
            </NavLink>{" "}
          </div>
        </div>

        {loading ? (
          <p className="text-gray-500 text-center mt-50">Loading profiles...</p>
        ) : (
          <div>
            <div
              className="max-w-[800]  overflow-x-auto lg:max-w-full overflow-y-auto max-h-[500px]"
              style={{ scrollbarWidth: "none" }}
            >
              <table className="min-w-full text-sm">
                <thead className="border-t overflow-y-auto border-gray-200">
                  <tr className="overflow-y-auto">
                    <th className="px-8 py-6 text-left border-r border-gray-200">
                      ID
                    </th>
                    <th className="px-8 py-6 text-left border-r border-gray-200">
                      Lock
                    </th>
                    <th className="px-4 py-2 min-w-50  text-left border-l border-gray-200">
                      Name
                    </th>
                    <th className="px-4 py-2  text-left border-l border-gray-200">
                      Email
                    </th>
                    <th className="px-4 py-2 min-w-70 text-left border-l border-gray-200 ">
                      Category
                    </th>
                    <th className="px-4 py-2 text-left border-l border-gray-200">
                      Status
                    </th>
                    <th className="px-4 py-4 text-left border-l border-gray-200">
                      Published
                    </th>
                    <th className="px-4 py-4 min-w-50 shrink-0 text-left border-l border-gray-200">
                      Created At
                    </th>
                    <th className="px-4 py-4 text-left border-l border-gray-200">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((profile, idx) => {
                    const basic = profile.basicInfo;
                    console.log("basic", basic);
                    return (
                      <tr
                        key={idx}
                        className="border-t overflow-y-auto last:border-b border-gray-200 hover:bg-gray-50 transition-all"
                      >
                        <td className="px-8 py-2">{basic.id}</td>
                        <td className="px-8 py-2">
                          {profile.accLock && (
                            <div>
                              {" "}
                              <Lock className="text-orange-600" size={18} />
                            </div>
                          )}{" "}
                        </td>
                        <td className="px-4 py-2 flex items-center gap-3">
                          {basic.profilePic ? (
                            <img
                              src={basic.profilePic}
                              alt={basic.firstName}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full text-gray-600 font-semibold">
                              {basic.firstName?.[0]}
                              {basic.lastName?.[0]}
                            </div>
                          )}
                          {basic.firstName} {basic.lastName}
                        </td>
                        <td className="px-4 py-2">{basic.emailId}</td>
                        <td className="px-4 py-2 w-70 text-gray-500">
                          {profile.category.length > 0 ? (
                            <div className="flex items-center gap-2 group relative">
                              <div className="bg-orange-600 px-2 w-fit py-1 text-white rounded-2xl font-semibold">
                                {profile.category[0]}
                              </div>
                              {profile.category.length > 1 && (
                                <div className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-sm font-medium">
                                  +{profile.category.length - 1}
                                </div>
                              )}
                              {profile.category.length > 1 && (
                                <div className="absolute right-0 text-white mt-1 hidden group-hover:block bg-gray-800 shadow-md rounded-md p-2 z-10">
                                  {profile.category
                                    .slice(1, 5)
                                    .map((item, index) => (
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
                            <div>---</div>
                          )}
                        </td>
                        <td className="px-4 py-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              profile.active
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {profile.active ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              profile.publish
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {profile.publish ? "Yes" : "No"}
                          </span>
                        </td>
                        <td className="px-4 w-50 shrink-0 py-2 text-gray-600">
                          {new Date(profile.createdAt).toLocaleString("en-US", {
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
                              <div className="h-50 border text-left px-2 py-2 rounded bg-white border-gray-200 w-30">
                                <div
                                  className="hover:bg-gray-100 py-1 px-1 cursor-pointer"
                                  onClick={() =>
                                    navigate(
                                      `/dashboard/talent-profile/view/${basic.id}`
                                    )
                                  }
                                >
                                  View
                                </div>
                                <div
                                  className="hover:bg-gray-100 py-1  px-1 cursor-pointer mt-2"
                                  onClick={() => handleUpdate(basic.id)}
                                >
                                  Update
                                </div>

                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 px-1 cursor-pointer"
                                  onClick={() =>
                                    handlePublish(
                                      basic.emailId,
                                      profile.publish
                                    )
                                  }
                                >
                                  {profile.publish
                                    ? "UnPublished"
                                    : "Published"}
                                </div>

                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 px-1 cursor-pointer"
                                  onClick={() =>
                                    handleLock(basic.id, profile.accLock)
                                  }
                                >
                                  {profile.accLock ? "Unlock" : "Lock"}
                                </div>

                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 px-1 cursor-pointer"
                                  onClick={() => handleDelete(basic.emailId)}
                                >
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
                  Showing 11 to 20 of 69 entries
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

import React, { useEffect, useState } from "react";
import axios from "axios";
import { EllipsisVertical } from "lucide-react";

export default function TalentProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 7;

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

  console.log("profiles", profiles);

  return (
    <div className="mx-2 lg:w-[78%] lg:mx-auto">
      <div className=" bg-white h-180 overflow-hidden rounded-lg border border-gray-300">
        <div className="px-6 py-6 flex justify-between  items-center">
          <h2 className="text-lg font-semibold">Talent Profiles</h2>
          <button className="bg-orange-500 shadow-lg hover:bg-orange-600 text-white px-4 py-2 rounded-md">
            Add New Profile
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading profiles...</p>
        ) : (
          <div className="overflow-y-auto">
            <table className="min-w-full overflow-y-auto text-sm">
              <thead className="border-t overflow-y-auto border-gray-200">
                <tr className="overflow-y-auto">
                  <th className="px-8 py-6 text-left border-r border-gray-200">
                    ID
                  </th>
                  <th className="px-4 py-2 text-left border-l border-gray-200">
                    Name
                  </th>
                  <th className="px-4 py-2 text-left border-l border-gray-200">
                    Email
                  </th>
                  <th className="px-4 py-2 text-left border-l border-gray-200 ">
                    Category
                  </th>
                  <th className="px-4 py-2 text-left border-l border-gray-200">
                    Status
                  </th>
                  <th className="px-4 py-4 text-left border-l border-gray-200">
                    Published
                  </th>
                  <th className="px-4 py-4 text-left border-l border-gray-200">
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
                      <td className="px-4 py-2 text-gray-500">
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
                              <div className="absolute top-full text-white mt-1 hidden group-hover:block bg-gray-800 shadow-md rounded-md p-2 z-10">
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
                      <td className="px-4 py-2 text-gray-600">
                        {new Date(basic.createdAt || Date.now()).toLocaleString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "numeric",
                          }
                        )}
                      </td>
                      <td>
                        <div className="hover:bg-gray-300 w-fit py-1 cursor-pointer mx-auto rounded-full px-1">
                          <EllipsisVertical
                            size={18}
                            className="text-gray-500 cursor-pointer"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4" className="py-6 px-5 text-md text-gray-500">
                    Showing 11 to 20 of 69 entries
                  </td>
                  <td
                    colspan="4"
                    className="py-6 px-5 text-md border text-gray-500"
                  ></td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

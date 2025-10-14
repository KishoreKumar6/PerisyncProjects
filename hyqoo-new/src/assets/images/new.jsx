import React, { useEffect, useState } from "react";
import axios from "axios";
import { EllipsisVertical, ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function TalentProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeActionId, setActiveActionId] = useState(null);

  const totalPages = 7;
  const navigate = useNavigate();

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
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleAction = (id) => {
    setActiveActionId((prevId) => (prevId === id ? null : id));
  };

  const handleDelete = async (email) => {
    try {
      const token = localStorage.getItem("hyqooToken");
      await axios.delete(
        `https://hyqoo.perisync.work/api/v1/hq/talent/profile`,
        {
          params: { email },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Profile Deleted Successfully!");
      setProfiles((prev) =>
        prev.filter((p) => p.basicInfo.emailId !== email)
      );
    } catch (error) {
      console.error("Error deleting profile:", error);
      toast.error("Failed to delete profile.");
    }
  };

  const handleView = (id) => {
    navigate(`/dashboard/talent-profile/view/${id}`);
  };

  return (
    <div className="mx-4 lg:w-[78%] w-[93%] lg:mt-0 mt-15 lg:mx-auto">
      <div className=" bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-6 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Talent Profiles</h2>
          <button className="bg-orange-600 shadow-lg font-semibold hover:bg-orange-700 text-white px-4 py-2 rounded-md">
            <NavLink to="/dashboard/talent-profile/create">
              Add New Profile
            </NavLink>
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading profiles...</p>
        ) : (
          <div>
            <div
              className="max-w-[800] overflow-x-auto lg:max-w-full overflow-y-auto max-h-[500px]"
              style={{ scrollbarWidth: "none" }}
            >
              <table className="min-w-full text-sm">
                <thead className="border-t border-gray-200">
                  <tr>
                    <th className="px-8 py-6 text-left border-r border-gray-200">ID</th>
                    <th className="px-4 py-2 min-w-50 text-left border-l border-gray-200">Name</th>
                    <th className="px-4 py-2 text-left border-l border-gray-200">Email</th>
                    <th className="px-4 py-2 min-w-70 text-left border-l border-gray-200">Category</th>
                    <th className="px-4 py-2 text-left border-l border-gray-200">Status</th>
                    <th className="px-4 py-4 text-left border-l border-gray-200">Published</th>
                    <th className="px-4 py-4 min-w-50 shrink-0 text-left border-l border-gray-200">Created At</th>
                    <th className="px-4 py-4 text-left border-l border-gray-200">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((profile, idx) => {
                    const basic = profile.basicInfo;
                    return (
                      <tr
                        key={idx}
                        className="border-t last:border-b border-gray-200 hover:bg-gray-50 transition-all"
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
                              <div className="h-40 border text-center px-2 py-2 rounded bg-white border-gray-200 w-25">
                                <div
                                  className="hover:bg-gray-100 py-1 rounded-md cursor-pointer"
                                  onClick={() => handleView(basic.id)}
                                >
                                  View
                                </div>
                                <div className="hover:bg-gray-100 py-1 rounded-md cursor-pointer mt-2">
                                  Update
                                </div>
                                <div className="hover:bg-gray-100 mt-2 py-1 rounded-md cursor-pointer">
                                  Lock
                                </div>
                                <div
                                  className="hover:bg-gray-100 mt-2 py-1 rounded-md cursor-pointer"
                                  onClick={() => handleDelete(basic.emailId)}
                                >
                                  Delete
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div>
              <div className="lg:flex border-t border-gray-200 items-center lg:justify-between">
                <div className="py-6 px-5 flex justify-center text-md text-gray-500">
                  Showing 11 to 20 of 69 entries
                </div>
                <div className="flex justify-center mb-4 lg:mb-0">
                  <div>
                    <div className="flex flex-wrap gap-2 px-6">
                      <button
                        className="px-3 py-2 rounded-md bg-gray-100 text-gray-600 hover:text-orange-600 hover:bg-orange-100"
                        onClick={handleBack}
                      >
                        <ChevronLeft size={18} />
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (pageNum) => (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`px-4 py-2 rounded-md ${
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
                        className="px-3 py-2 rounded-md bg-gray-100 text-gray-600 hover:text-orange-600 hover:bg-orange-100"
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
    </div>
  );
}







import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import InfoForm from "../pages/InfoForm";
import Skills from "../pages/Skills";
import WorkExp from "../pages/WorkExp";
import Education from "../pages/Education";
import Certificates from "../pages/Certificates";
import { toast } from "react-toastify";
import axios from "axios";
import { ArrowLeft } from "lucide-react";

const tabs = ["Info", "Skills", "Work Experience", "Education", "Certificates"];

export default function CreateTalentProfile() {
  const [activeTab, setActiveTab] = useState("Info");
  const [loading, setLoading] = useState(false);
  const [infoData, setInfoData] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      // View / edit mode: fetch existing data
      const fetchProfile = async () => {
        try {
          setLoading(true);
          const token = localStorage.getItem("hyqooToken");
          const res = await axios.get(
            `https://hyqoo.perisync.work/api/v1/hq/talent/profile/view`,
            {
              params: { id },
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          const profile = res.data.data;
          // Possibly transform fields if needed
          setInfoData(profile);
        } catch (err) {
          console.error("Failed to fetch profile:", err);
          toast.error("Could not load profile data.");
        } finally {
          setLoading(false);
        }
      };
      fetchProfile();
    } else {
      // Create mode: initialize empty structure
      setInfoData({
        basicInfo: {
          emailId: "",
          firstName: "",
          middleName: "",
          lastName: "",
          profileImageBase64: "",
        },
        professionalInfo: {
          designation: "",
          totalExperience: "",
          city: "",
          state: "",
          country: "",
          executiveSummary: "",
        },
        technicalSkills_json: [
          {
            skillName: "",
            experience: "",
            expertiesLevel: "",
            sortOrder: 0,
          },
        ],
        otherSkills_json: [
          {
            skillName: "",
            experience: "",
            expertiesLevel: "",
            sortOrder: 0,
          },
        ],
        candidateWorkExperience: [
          {
            jobTitle: "",
            positionType: "",
            companyName: "",
            location: "",
            is_remote: false,
            startDate: "",
            endDate: "",
            jobDescription: "",
          },
        ],
        candidateEducationalHistory: [
          {
            schoolType: "",
            schoolName: "",
            degreeType: "",
            degreeName: "",
            majorIn: "",
            inProcess: "No",
            startDate: "",
            endDate: "",
            degreeDate: "",
          },
        ],
        candidateCertificate: [
          {
            name: "",
            organization: "",
            issued_date: "",
            expiry_date: "",
            logo_base64: "",
            credential_URL: "",
            serial_number: "",
            sortOrder: 1,
          },
        ],
      });
    }
  }, [id]);

  const handleCreate = async () => {
    if (!infoData) {
      toast.error("No data to submit");
      return;
    }
    const { emailId, firstName, lastName } = infoData.basicInfo;
    const { totalExperience, city, state, country, executiveSummary } =
      infoData.professionalInfo;

    if (
      !emailId ||
      !firstName ||
      !lastName ||
      !totalExperience ||
      !city ||
      !state ||
      !country ||
      !executiveSummary
    ) {
      toast.error("Please fill the required fields in all the tabs.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("hyqooToken");
      // Use POST for both create and update
      const response = await axios.post(
        `https://hyqoo.perisync.work/api/v1/hq/talent/profile`,
        infoData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (id) {
        toast.success("Profile updated successfully!");
      } else {
        toast.success("Profile created successfully!");
      }
      navigate("/dashboard/talent-profile");
    } catch (error) {
      console.error("Error submitting profile:", error);
      toast.error("Failed to submit profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:p-6 lg:w-[82%] w-[92%] mx-auto bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex gap-2">
          <div className="px-2 py-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <ArrowLeft
              className="text-gray-500"
              onClick={() => navigate("/dashboard/talent-profile")}
            />
          </div>
          <h1 className="text-gray-700 text-lg font-medium translate-y-1.5">
            {id ? "Edit Talent Profile" : "Create Talent Profile"}
          </h1>
        </div>
        <button
          className="bg-orange-600 font-semibold hover:bg-orange-700 text-white px-5 py-2 rounded shadow-lg"
          onClick={handleCreate}
          disabled={loading}
        >
          {loading ? (id ? "Updating..." : "Creating...") : id ? "Update" : "Create"}
        </button>
      </div>

      <div
        className="flex overflow-auto space-x-8 border-b border-gray-200 mt-2"
        style={{ scrollbarWidth: "none" }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-2 cursor-pointer shrink-0 text-md font-medium ${
              activeTab === tab
                ? "text-orange-500 border-b-2 border-orange-500"
                : "text-gray-600 hover:text-orange-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-6 relative">
        {!infoData ? (
          <div className="text-gray-500 mt-10">Loading profile data...</div>
        ) : (
          <>
            {activeTab === "Info" && (
              <InfoForm infoData={infoData} setInfoData={setInfoData} />
            )}
            {activeTab === "Skills" && (
              <Skills infoData={infoData} setInfoData={setInfoData} />
            )}
            {activeTab === "Work Experience" && (
              <WorkExp infoData={infoData} setInfoData={setInfoData} />
            )}
            {activeTab === "Education" && (
              <Education infoData={infoData} setInfoData={setInfoData} />
            )}
            {activeTab === "Certificates" && (
              <Certificates infoData={infoData} setInfoData={setInfoData} />
            )}
          </>
        )}
      </div>
    </div>
  );
}




import React, { useEffect, useState } from "react";
import InfoForm from "../pages/InfoForm";
import Skills from "../pages/Skills";
import WorkExp from "../pages/WorkExp";
import Education from "../pages/Education";
import Certificates from "../pages/Certificates";
import { toast } from "react-toastify";
import axios from "axios";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const tabs = ["Info", "Skills", "Work Experience", "Education", "Certificates"];

export default function CreateTalentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isViewMode = !!id; // true if viewing/editing existing profile

  const [activeTab, setActiveTab] = useState("Info");
  const [loading, setLoading] = useState(false);
  const [infoData, setInfoData] = useState(null);

  const defaultInfoData = {
    basicInfo: {
      emailId: "",
      firstName: "",
      middleName: "",
      lastName: "",
      profileImageBase64: "",
    },
    professionalInfo: {
      designation: "",
      totalExperience: "",
      city: "",
      state: "",
      country: "",
      executiveSummary: "",
    },
    technicalSkills_json: [
      { skillName: "", experience: "", expertiesLevel: "", sortOrder: 0 },
    ],
    otherSkills_json: [
      { skillName: "", experience: "", expertiesLevel: "", sortOrder: 0 },
    ],
    candidateWorkExperience: [
      {
        jobTitle: "",
        positionType: "",
        companyName: "",
        location: "",
        is_remote: false,
        startDate: "",
        endDate: "",
        jobDescription: "",
      },
    ],
    candidateEducationalHistory: [
      {
        schoolType: "",
        schoolName: "",
        degreeType: "",
        degreeName: "",
        majorIn: "",
        inProcess: "No",
        startDate: "",
        endDate: "",
        degreeDate: "",
      },
    ],
    candidateCertificate: [
      {
        name: "",
        organization: "",
        issued_date: "",
        expiry_date: "",
        logo_base64: "",
        credential_URL: "",
        serial_number: "",
        sortOrder: 1,
      },
    ],
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("hyqooToken");

        if (!id) {
          setInfoData(defaultInfoData);
        } else {
          const res = await axios.get(
            "https://hyqoo.perisync.work/api/v1/hq/talent/profile/view",
            {
              params: { id },
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          setInfoData(res.data || defaultInfoData);
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
        toast.error("Could not load profile data.");
        setInfoData(defaultInfoData);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  const handleCreate = async () => {
    if (!infoData?.basicInfo || !infoData?.professionalInfo) {
      toast.error("Profile data is incomplete.");
      return;
    }

    const { emailId, firstName, lastName } = infoData.basicInfo;
    const { totalExperience, city, state, country, executiveSummary } =
      infoData.professionalInfo;

    if (
      !emailId ||
      !firstName ||
      !lastName ||
      !totalExperience ||
      !city ||
      !state ||
      !country ||
      !executiveSummary
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("hyqooToken");
      await axios.post(
        "https://hyqoo.perisync.work/api/v1/hq/talent/profile",
        infoData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      toast.success("Profile saved successfully!");
      navigate("/dashboard/talent-profile");
    } catch (error) {
      console.error("Error saving profile:", error);
      toast.error("Failed to save profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:p-6 lg:w-[82%] w-[92%] mx-auto bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex gap-2">
          <div className="px-2 py-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <ArrowLeft
              className="text-gray-500"
              onClick={() => navigate("/dashboard/talent-profile")}
            />
          </div>
          <h1 className="text-gray-700 text-lg font-medium translate-y-1.5">
            {isViewMode ? "View Talent Profile" : "Create Talent Profile"}
          </h1>
        </div>

        {!isViewMode && (
          <button
            className="bg-orange-600 cursor-pointer font-semibold hover:bg-orange-700 text-white px-5 py-2 rounded shadow-lg"
            onClick={handleCreate}
            disabled={loading}
          >
            Create
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex overflow-auto space-x-8 border-b border-gray-200 mt-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-2 text-md font-medium ${
              activeTab === tab
                ? "text-orange-500 border-b-2 border-orange-500"
                : "text-gray-600 hover:text-orange-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      {infoData ? (
        <div className="mt-6 relative">
          {activeTab === "Info" && (
            <InfoForm
              infoData={infoData}
              setInfoData={setInfoData}
              isViewMode={isViewMode}
            />
          )}
          {activeTab === "Skills" && (
            <Skills
              infoData={infoData}
              setInfoData={setInfoData}
              isViewMode={isViewMode}
            />
          )}
          {activeTab === "Work Experience" && (
            <WorkExp
              infoData={infoData}
              setInfoData={setInfoData}
              isViewMode={isViewMode}
            />
          )}
          {activeTab === "Education" && (
            <Education
              infoData={infoData}
              setInfoData={setInfoData}
              isViewMode={isViewMode}
            />
          )}
          {activeTab === "Certificates" && (
            <Certificates
              infoData={infoData}
              setInfoData={setInfoData}
              isViewMode={isViewMode}
            />
          )}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-6">
          Loading profile data...
        </div>
      )}
    </div>
  );
}

<input
  type="text"
  value={infoData.basicInfo.firstName}
  onChange={(e) => handleChange("basicInfo", "firstName", e.target.value)}
  disabled={isViewMode}
/>

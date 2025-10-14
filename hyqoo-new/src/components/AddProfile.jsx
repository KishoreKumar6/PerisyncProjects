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
import { useLocation } from "react-router-dom";

const tabs = ["Info", "Skills", "Work Experience", "Education", "Certificates"];

export default function CreateTalentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Info");
  const [loading, setLoading] = useState(false);
  const [infoData, setInfoData] = useState(null);

  const location = useLocation();
  const isViewMode = location.pathname.includes("/view/");
  const isEditMode = location.pathname.includes("/update/");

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
      if (!id) {
        setInfoData(defaultInfoData);
        return;
      }

      try {
        setLoading(true);
        const token = localStorage.getItem("hyqooToken");
        const res = await axios.get(
          "https://hyqoo.perisync.work/api/v1/hq/talent/profile/view",
          {
            params: { id },
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setInfoData(res.data || defaultInfoData);

        console.log("res", res.data);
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

  console.log("infodd", infoData);

  const handleCreate = async () => {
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
            {/* {id ? "Edit Talent Profile" : "Create Talent Profile"} */}
            {isViewMode ? (
              <div className="flex gap-1">
                <h1>{infoData?.basicInfo?.firstName || "talent"}</h1>
                <h1>{infoData?.basicInfo?.lastName || "talent"}</h1>
              </div>
            ) : (
              <div>{id ? "Edit Talent Profile" : "Create Talent Profile"}</div>
            )}
          </h1>
        </div>
        <button
          className={`font-semibold px-5 py-2 rounded shadow-lg ${
            isViewMode
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-orange-600 text-white hover:bg-orange-700 cursor-pointer"
          }`}
          onClick={handleCreate}
          disabled={isViewMode}
        >
          {isEditMode ? "Update" : "Create"}
        </button>
      </div>

      {/* Tabs */}
      <div
        className="flex overflow-auto space-x-8 border-b border-gray-200 mt-2"
        style={{ scrollbarWidth: "none" }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-2 text-md shrink-0 cursor-pointer font-medium ${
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

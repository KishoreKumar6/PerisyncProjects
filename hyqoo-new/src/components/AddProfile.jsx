import React, { useState } from "react";
import InfoForm from "../pages/InfoForm";
import Skills from "../pages/Skills";
import WorkExp from "../pages/WorkExp";
import Education from "../pages/Education";
import Certificates from "../pages/Certificates";
import { toast } from "react-toastify";
import axios from "axios";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const tabs = ["Info", "Skills", "Work Experience", "Education", "Certificates"];

// https://hyqoo.perisync.work/api/v1/hq/talent/profile

export default function CreateTalentProfile() {
  const [activeTab, setActiveTab] = useState("Info");
  const [infoData, setInfoData] = useState({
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

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      toast.error("Please fill the required fields in all the tabs.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("hyqooToken");

      const response = await axios.post(
        "https://hyqoo.perisync.work/api/v1/hq/talent/profile",
        infoData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      toast.success("Profile created successfully!");
      navigate("/dashboard/talent-profile");
      console.log("Response:", response.data);
    } catch (error) {
      console.error("Error creating profile:", error);
      toast.error("Failed to create profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:p-6 lg:w-[82%] w-[92%] mx-auto bg-white lg:max-h-[100px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex gap-2">
          <div className="px-2 py-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <ArrowLeft
              className=" text-gray-500"
              onClick={() => navigate("/dashboard/talent-profile")}
            />
          </div>

          <h1 className="text-gray-700 text-lg font-medium translate-y-1.5">
            Create Talent Profile
          </h1>
        </div>
        <button
          className="bg-orange-600 font-semibold hover:bg-orange-700 cursor-pointer text-white px-5 py-2 rounded shadow-lg"
          onClick={handleCreate}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create"}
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

      {/* Tabs Content */}

      {/* <div className="mt-6 relative">
        {" "}
        {activeTab === "Info" && <InfoForm setInfoData={setInfoData} />}{" "}
        {activeTab === "Skills" && <Skills setInfoData={setInfoData} />}{" "}
        {activeTab === "Work Experience" && (
          <WorkExp setInfoData={setInfoData} />
        )}{" "}
        {activeTab === "Education" && <Education setInfoData={setInfoData} />}{" "}
        {activeTab === "Certificates" && (
          <Certificates setInfoData={setInfoData} />
        )}{" "}
      </div> */}

      <div className="mt-6 relative">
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
      </div>

      {/* <div className="mt-6 relative">
        <div style={{ display: activeTab === "Info" ? "block" : "none" }}>
          <InfoForm setInfoData={setInfoData} />
        </div>

        <div style={{ display: activeTab === "Skills" ? "block" : "none" }}>
          <Skills setInfoData={setInfoData} />
        </div>

        <div
          style={{
            display: activeTab === "Work Experience" ? "block" : "none",
          }}
        >
          <WorkExp setInfoData={setInfoData} />
        </div>

        <div style={{ display: activeTab === "Education" ? "block" : "none" }}>
          <Education setInfoData={setInfoData} />
        </div>

        <div
          style={{ display: activeTab === "Certificates" ? "block" : "none" }}
        >
          <Certificates setInfoData={setInfoData} />
        </div>
      </div> */}
    </div>
  );
}

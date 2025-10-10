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
    <div className="lg:p-6 lg:w-[82%] w-[92%] mx-auto bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex gap-2">
          <div className="px-2 py-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <ArrowLeft className=" text-gray-500" />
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

      {/* Tab Content */}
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
    </div>
  );
}





import React from "react";

export default function Skills({ infoData, setInfoData }) {
  const technicalSkills = infoData.technicalSkills_json || [];
  const otherSkills = infoData.otherSkills_json || [];

  const handleSkillChange = (type, index, key, value) => {
    const updated = [...infoData[type]];
    updated[index][key] = key === "sortOrder" ? Number(value) : value;

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  const addSkill = (type) => {
    const updated = [...infoData[type]];
    updated.push({
      skillName: "",
      experience: "",
      expertiesLevel: "",
      sortOrder: 0,
    });

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  const removeSkill = (type, index) => {
    const updated = [...infoData[type]];
    updated.splice(index, 1);

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  const renderSkillSection = (title, skills, type) => (
    <div className="bg-white border border-gray-300 rounded-md">
      <div className="mb-4">
        <h2 className="text-lg px-6 border-gray-300 font-semibold text-gray-800 border-b py-6">
          {title}
        </h2>

        {skills.length === 0 ? (
          <div>
            <p className="text-gray-500 text-center py-5">
              No {title} added.
            </p>
            <div className="flex justify-center">
              <button
                className="bg-orange-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
                onClick={() => addSkill(type)}
              >
                Add
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 px-6 py-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4 relative border-b border-gray-200 p-4 rounded-md"
              >
                <button
                  className="absolute top-5 right-1 cursor-pointer text-gray-400 hover:text-gray-600 text-xl font-bold"
                  onClick={() => removeSkill(type, index)}
                >
                  ×
                </button>

                <input
                  type="text"
                  placeholder="Skill Name"
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={skill.skillName}
                  onChange={(e) =>
                    handleSkillChange(type, index, "skillName", e.target.value)
                  }
                />

                <input
                  type="number"
                  placeholder="Experience"
                  className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={skill.experience}
                  onChange={(e) =>
                    handleSkillChange(type, index, "experience", e.target.value)
                  }
                />

                <select
                  className="w-full h-[42px] border border-gray-300 rounded px-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={skill.expertiesLevel}
                  onChange={(e) =>
                    handleSkillChange(type, index, "expertiesLevel", e.target.value)
                  }
                >
                  <option value="">Select Level</option>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            ))}
            <button
              className="bg-orange-600 w-17 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
              onClick={() => addSkill(type)}
            >
              Add
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // Return JSX rendering both skill sections
  return (
    <div className="min-h-screen">
      <div className="mx-auto space-y-8">
        {/* Technical Skills Section */}
        {renderSkillSection("Technical Skills", technicalSkills, "technicalSkills_json")}

        {/* Other Skills Section */}
        {renderSkillSection("Other Skills", otherSkills, "otherSkills_json")}
      </div>
    </div>
  );
}




import React from "react";

export default function Skills({ infoData, setInfoData }) {
  const technicalSkills = infoData.technicalSkills_json || [];
  const otherSkills = infoData.otherSkills_json || [];

  const handleSkillChange = (type, index, key, value) => {
    const updated = [...infoData[type]];
    updated[index][key] = key === "sortOrder" ? Number(value) : value;

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  const addSkill = (type) => {
    const updated = [...infoData[type]];
    updated.push({
      skillName: "",
      experience: "",
      expertiesLevel: "",
      sortOrder: 0,
    });

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  const removeSkill = (type, index) => {
    const updated = [...infoData[type]];
    updated.splice(index, 1);

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto space-y-8">
        {/* Technical Skills Section */}
        <div className="bg-white border border-gray-300 rounded-md">
          <h2 className="text-lg px-6 border-gray-300 font-semibold text-gray-800 border-b py-6">
            Technical Skills
          </h2>

          {technicalSkills.length === 0 ? (
            <div>
              <p className="text-gray-500 text-center py-5">
                No Technical Skills added.
              </p>
              <div className="flex justify-center">
                <button
                  className="bg-orange-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
                  onClick={() => addSkill("technicalSkills_json")}
                >
                  Add
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 px-6 py-4">
              {technicalSkills.map((skill, index) => (
                <div
                  key={index}
                  className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4 relative border-b border-gray-200 p-4 rounded-md"
                >
                  <button
                    className="absolute top-5 right-1 cursor-pointer text-gray-400 hover:text-gray-600 text-xl font-bold"
                    onClick={() => removeSkill("technicalSkills_json", index)}
                  >
                    ×
                  </button>

                  <input
                    type="text"
                    placeholder="Skill Name"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={skill.skillName}
                    onChange={(e) =>
                      handleSkillChange(
                        "technicalSkills_json",
                        index,
                        "skillName",
                        e.target.value
                      )
                    }
                  />

                  <input
                    type="number"
                    placeholder="Experience"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={skill.experience}
                    onChange={(e) =>
                      handleSkillChange(
                        "technicalSkills_json",
                        index,
                        "experience",
                        e.target.value
                      )
                    }
                  />

                  <select
                    className="w-full h-[42px] border border-gray-300 rounded px-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={skill.expertiesLevel}
                    onChange={(e) =>
                      handleSkillChange(
                        "technicalSkills_json",
                        index,
                        "expertiesLevel",
                        e.target.value
                      )
                    }
                  >
                    <option value="">Select Level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              ))}
              <button
                className="bg-orange-600 w-17 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
                onClick={() => addSkill("technicalSkills_json")}
              >
                Add
              </button>
            </div>
          )}
        </div>

        {/* Other Skills Section */}
        <div className="bg-white border border-gray-300 rounded-md">
          <h2 className="text-lg px-6 border-gray-300 font-semibold text-gray-800 border-b py-6">
            Other Skills
          </h2>

          {otherSkills.length === 0 ? (
            <div>
              <p className="text-gray-500 text-center py-5">
                No Other Skills added.
              </p>
              <div className="flex justify-center">
                <button
                  className="bg-orange-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
                  onClick={() => addSkill("otherSkills_json")}
                >
                  Add
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 px-6 py-4">
              {otherSkills.map((skill, index) => (
                <div
                  key={index}
                  className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4 relative border-b border-gray-200 p-4 rounded-md"
                >
                  <button
                    className="absolute top-5 right-1 cursor-pointer text-gray-400 hover:text-gray-600 text-xl font-bold"
                    onClick={() => removeSkill("otherSkills_json", index)}
                  >
                    ×
                  </button>

                  <input
                    type="text"
                    placeholder="Skill Name"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={skill.skillName}
                    onChange={(e) =>
                      handleSkillChange(
                        "otherSkills_json",
                        index,
                        "skillName",
                        e.target.value
                      )
                    }
                  />

                  <input
                    type="number"
                    placeholder="Experience"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={skill.experience}
                    onChange={(e) =>
                      handleSkillChange(
                        "otherSkills_json",
                        index,
                        "experience",
                        e.target.value
                      )
                    }
                  />

                  <select
                    className="w-full h-[42px] border border-gray-300 rounded px-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                    value={skill.expertiesLevel}
                    onChange={(e) =>
                      handleSkillChange(
                        "otherSkills_json",
                        index,
                        "expertiesLevel",
                        e.target.value
                      )
                    }
                  >
                    <option value="">Select Level</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              ))}
              <button
                className="bg-orange-600 w-17 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
                onClick={() => addSkill("otherSkills_json")}
              >
                Add
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}






import React from "react";

export default function WorkExp({ infoData, setInfoData }) {
  const workExperience = infoData.candidateWorkExperience || [];

  const handleChange = (index, key, value) => {
    const updated = [...workExperience];
    updated[index][key] = key === "is_remote" ? value === "Yes" : value;

    setInfoData((prev) => ({
      ...prev,
      candidateWorkExperience: updated,
    }));
  };

  const handleAddClick = () => {
    const updated = [...workExperience];
    updated.push({
      jobTitle: "",
      positionType: "",
      companyName: "",
      location: "",
      is_remote: false,
      startDate: "",
      endDate: "",
      jobDescription: "",
    });

    setInfoData((prev) => ({
      ...prev,
      candidateWorkExperience: updated,
    }));
  };

  const handleRemoveForm = (index) => {
    const updated = [...workExperience];
    updated.splice(index, 1);

    setInfoData((prev) => ({
      ...prev,
      candidateWorkExperience: updated,
    }));
  };

  return (
    <div className="bg-white border border-gray-300 rounded-md">
      <div className="mb-4">
        <h2 className="text-lg px-6 border-gray-300 font-semibold text-gray-800 border-b py-6">
          Work Experience
        </h2>

        {workExperience.length === 0 ? (
          <div>
            <p className="text-gray-500 text-center py-5">
              No Work Experience added.
            </p>
            <div className="flex justify-center">
              <button
                className="bg-orange-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
                onClick={handleAddClick}
              >
                Add
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 px-6 py-4">
            {workExperience.map((exp, index) => (
              <div
                key={index}
                className="p-6 border border-gray-300 rounded-md relative"
              >
                <button
                  className="absolute top-5 right-4 cursor-pointer text-gray-400 hover:text-gray-600 text-xl font-bold"
                  onClick={() => handleRemoveForm(index)}
                >
                  ×
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={exp.jobTitle}
                      onChange={(e) =>
                        handleChange(index, "jobTitle", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Position Type
                    </label>
                    <select
                      value={exp.positionType}
                      onChange={(e) =>
                        handleChange(index, "positionType", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="">Select Type</option>
                      <option>Full Time</option>
                      <option>Part Time</option>
                      <option>Contract</option>
                      <option>Internship</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={exp.companyName}
                      onChange={(e) =>
                        handleChange(index, "companyName", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Location *
                    </label>
                    <input
                      type="text"
                      value={exp.location}
                      onChange={(e) =>
                        handleChange(index, "location", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Remote *
                    </label>
                    <select
                      value={exp.is_remote ? "Yes" : "No"}
                      onChange={(e) =>
                        handleChange(index, "is_remote", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="">Select</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      value={exp.startDate}
                      onChange={(e) =>
                        handleChange(index, "startDate", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      End Date *
                    </label>
                    <input
                      type="date"
                      value={exp.endDate}
                      onChange={(e) =>
                        handleChange(index, "endDate", e.target.value)
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="text-sm text-gray-600 block mb-1">
                    Job Description *
                  </label>
                  <textarea
                    rows={4}
                    value={exp.jobDescription}
                    onChange={(e) =>
                      handleChange(index, "jobDescription", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  ></textarea>
                </div>
              </div>
            ))}

            {/* Add Button */}
            <button
              className="bg-orange-600 w-17 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
              onClick={handleAddClick}
            >
              Add
            </button>
          </div>
        )}
      </div>
    </div>
  );
}



import React, { useState } from "react";

export default function ProfileImageUpload({ handleFileChange }) {
  const [fileSelected, setFileSelected] = useState(false);

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileSelected(true);
      handleFileChange("basicInfo", "profileImageBase64", file);
    } else {
      setFileSelected(false);
    }
  };

  return (
    <label className="mt-6 block border border-gray-300 rounded-md py-12 text-center text-gray-500 text-sm cursor-pointer hover:border-orange-600 transition">
      <input
        type="file"
        accept="image/*"
        onChange={onFileChange}
        className="w-full cursor-pointer rounded px-3 py-2 text-sm focus:outline-none"
      />
      {!fileSelected && (
        <>
          <p className="font-medium text-gray-600">Profile Picture</p>
          <p className="text-xs text-gray-600 mt-1">
            Drag & drop or click to browse
          </p>
        </>
      )}
    </label>
  );
}

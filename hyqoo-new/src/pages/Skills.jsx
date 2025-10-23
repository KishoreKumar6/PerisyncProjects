import React, { useState } from "react";

export default function SkillsPage({ infoData, setInfoData, isViewMode }) {
  const technicalSkills = infoData.technicalSkills_json;
  const otherSkills = infoData.otherSkills_json;

  console.log("techLenght", technicalSkills.length);

  const handleSkillChange = (type, index, key, value) => {
    const updated = [...infoData[type]];
    updated[index][key] = key === "sortOrder" ? Number(value) : value;

    console.log("skillupdated", updated);

    setInfoData((prev) => ({
      ...prev,
      [type]: updated,
    }));
  };

  // const addSkill = (type) => {
  //   const updated = [...infoData[type]];
  //   updated.push({
  //     skillName: "",
  //     experience: "",
  //     expertiesLevel: "",
  //     sortOrder: 0,
  //   });

  //   console.log("addupdated", updated);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     [type]: updated,
  //   }));
  // };

  const addSkill = (type) => {
    setInfoData((prev) => ({
      ...prev,
      [type]: [
        ...prev[type],
        { skillName: "", experience: "", expertiesLevel: "", sortOrder: 0 },
      ],
    }));
  };
  // const removeSkill = (type, index) => {
  //   const updated = [...infoData[type]];
  //   updated.splice(index, 1);

  //   console.log("removeupdated", updated);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     [type]: updated,
  //   }));
  // };

  const removeSkill = (type, index) => {
    setInfoData((prev) => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      <div className="mx-auto space-y-8">
        {/* Technical Skills Section */}
        <div className="bg-white border border-gray-300 rounded-md">
          <div className="mb-4">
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
                      disabled={isViewMode}
                    >
                      ×
                    </button>

                    <input
                      type="text"
                      placeholder="Skill Name"
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      value={skill.skillName}
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                  disabled={isViewMode}
                >
                  Add
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Other Skills Section */}
        <div className="bg-white border border-gray-300 rounded-md">
          <div className="mb-4">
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
                    className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4 relative border border-gray-200 p-4 rounded-md"
                  >
                    <button
                      className="absolute top-5 right-1 cursor-pointer text-gray-400 hover:text-gray-600 text-xl font-bold"
                      onClick={() => removeSkill("otherSkills_json", index)}
                      disabled={isViewMode}
                    >
                      ×
                    </button>

                    <input
                      type="text"
                      placeholder="Skill Name"
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      value={skill.skillName}
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
                      onChange={(e) =>
                        handleSkillChange(
                          "otherSkills_json",
                          index,
                          "experience",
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
                  disabled={isViewMode}
                >
                  Add
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

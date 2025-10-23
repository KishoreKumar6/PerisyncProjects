import React from "react";

export default function WorkExp({ infoData, setInfoData, isViewMode }) {
  const workExperience = infoData.candidateWorkExperience;

  console.log("workExperience", workExperience.length);

  const handleChange = (index, key, value) => {
    const updated = [...workExperience];
    updated[index][key] = key === "is_remote" ? value === "Yes" : value;

    console.log("workupdated", updated);

    setInfoData((prev) => ({
      ...prev,
      candidateWorkExperience: updated,
    }));
  };

  // const handleChange = (index, key, value) => {
  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateWorkExperience: [
  //       {
  //         ...workExperience[index],
  //         [key]: value,
  //       },
  //     ],
  //   }));
  // };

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

    console.log("addworkupdated", updated);

    setInfoData((prev) => ({
      ...prev,
      candidateWorkExperience: updated,
    }));
  };

  const handleRemoveForm = (index) => {
    const updated = [...workExperience];
    updated.splice(index, 1);

    console.log("removeworkupdated", updated);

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
                className="p-6 border-b border-gray-300 relative"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 block mb-1">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={exp.jobTitle}
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                      disabled={isViewMode}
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
                    disabled={isViewMode}
                    value={exp.jobDescription}
                    onChange={(e) =>
                      handleChange(index, "jobDescription", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  ></textarea>
                </div>
                <div className="text-end">
                  <button
                    className="cursor-pointer text-orange-600 py-1 hover:bg-orange-50 text-md border border-orange-600 px-3 rounded-md mt-3"
                    disabled={isViewMode}
                    onClick={() => handleRemoveForm(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button
              className="bg-orange-600 w-17 cursor-pointer text-white px-4 py-2 rounded hover:bg-orange-700 transition"
              onClick={handleAddClick}
              disabled={isViewMode}
            >
              Add
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

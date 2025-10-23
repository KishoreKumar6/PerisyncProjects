import React, { useState } from "react";

const Education = ({ infoData, setInfoData, isViewMode }) => {
  const forms = infoData.candidateEducationalHistory;

  console.log("formlenght", forms.length);

  // const handleAddForm = () => {
  //   const updated = [...forms];
  //   updated.push({
  //     schoolType: "",
  //     schoolName: "",
  //     degreeType: "",
  //     degreeName: "",
  //     majorIn: "",
  //     inProcess: "No",
  //     startDate: "",
  //     endDate: "",
  //     degreeDate: "",
  //   });

  //   console.log("eduaddupdated", updated);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateEducationalHistory: updated,
  //   }));
  // };

  const handleAddForm = () => {
    setInfoData((prev) => ({
      ...prev,
      candidateEducationalHistory: [
        ...prev.candidateEducationalHistory,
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
    }));
  };

  // const handleRemoveForm = (index) => {
  //   const updatedForms = [...forms];
  //   updatedForms.splice(index, 1);

  //   console.log("eduremoveupdated", updatedForms);
  //   console.log("index", index);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateEducationalHistory: updatedForms,
  //   }));
  // };

  const handleRemoveForm = (index) => {
    setInfoData((prev) => ({
      ...prev,
      candidateEducationalHistory: prev.candidateEducationalHistory.filter(
        (_, i) => i !== index
      ),
    }));
  };

  // const handleChange = (index, key, value) => {
  //   const updatedForms = [...forms];
  //   updatedForms[index][key] = value;

  //   console.log("eduupdated", updatedForms);
  //   console.log("index", index);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateEducationalHistory: updatedForms,
  //   }));
  // };

  const handleChange = (index, key, value) => {
    setInfoData((prev) => ({
      ...prev,
      candidateEducationalHistory: prev.candidateEducationalHistory.map(
        (edu, i) => (i === index ? { ...edu, [key]: value } : edu)
      ),
    }));
  };

  return (
    <div className="bg-white border border-gray-300 rounded-md">
      <div>
        <h2 className="text-lg px-6 border-gray-300 font-semibold text-gray-800 border-b py-6">
          Education History
        </h2>

        {forms.length === 0 && (
          <div>
            <p className="text-gray-500 text-center py-5">
              No Education History added.
            </p>
            <div className="flex justify-center">
              <button
                onClick={handleAddForm}
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition cursor-pointer"
              >
                Add
              </button>
            </div>
          </div>
        )}

        <div className="space-y-6 px-6 py-4">
          {forms.map((form, index) => (
            <div
              key={index}
              className="p-6 border-b border-gray-300 rounded-md bg-white"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    School Type *
                  </label>
                  <input
                    type="text"
                    disabled={isViewMode}
                    value={form.schoolType}
                    onChange={(e) =>
                      handleChange(index, "schoolType", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    School Name *
                  </label>
                  <input
                    type="text"
                    disabled={isViewMode}
                    value={form.schoolName}
                    onChange={(e) =>
                      handleChange(index, "schoolName", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Degree Type *
                  </label>
                  <input
                    type="text"
                    disabled={isViewMode}
                    value={form.degreeType}
                    onChange={(e) =>
                      handleChange(index, "degreeType", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Degree Name *
                  </label>
                  <input
                    type="text"
                    disabled={isViewMode}
                    value={form.degreeName}
                    onChange={(e) =>
                      handleChange(index, "degreeName", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Major In
                  </label>
                  <input
                    type="text"
                    value={form.majorIn}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "majorIn", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Education In Process
                  </label>
                  <select
                    value={form.inProcess}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "inProcess", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={form.startDate}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "startDate", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={form.endDate}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "endDate", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Degree Date
                  </label>
                  <input
                    type="date"
                    value={form.degreeDate}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "degreeDate", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="text-end">
                <button
                  onClick={() => handleRemoveForm(index)}
                  disabled={isViewMode}
                  className="cursor-pointer text-orange-600 py-1 hover:bg-orange-50 border border-orange-600 px-3 rounded-md mt-4 transition"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {forms.length > 0 && (
            <div className="">
              <button
                onClick={handleAddForm}
                disabled={isViewMode}
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition cursor-pointer"
              >
                Add
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Education;

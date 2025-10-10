import { useState } from "react";

function InfoForm({infoData, setInfoData }) {
 

  const handleChange = (obj, key, value) => {
    const updated = {
      ...infoData,
      [obj]: {
        ...infoData[obj],
        [key]: key === "totalExperience" ? Number(value) : value,
      },
    };

    console.log("updated", updated);
    console.log("0bj", obj);

    setInfoData(updated);
  };

  console.log("setinfo", setInfoData);

  const handleFileChange = (obj, key, file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      handleChange(obj, key, reader.result);
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };


  return (
    <div className="space-y-8 ">
      {/* Basic Info */}
      <div className="border border-gray-300 rounded-md p-6">
        <h2 className="text-gray-700 font-medium mb-4 text-lg border-b border-gray-200 py-3">Basic Info</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              First Name *
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.basicInfo.firstName}
              onChange={(e) =>
                handleChange("basicInfo", "firstName", e.target.value)
              }
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Middle Name
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.basicInfo.middleName}
              onChange={(e) =>
                handleChange("basicInfo", "middleName", e.target.value)
              }
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Last Name *
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.basicInfo.lastName}
              onChange={(e) =>
                handleChange("basicInfo", "lastName", e.target.value)
              }
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-sm text-gray-600 block mb-1">Email *</label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
            value={infoData.basicInfo.emailId}
            onChange={(e) =>
              handleChange("basicInfo", "emailId", e.target.value)
            }
          />
        </div>

        {/* Profile Picture */}
        <label className="mt-6 block border border-gray-300 rounded-md py-12 text-center text-gray-500 text-sm cursor-pointer hover:border-orange-600 transition">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              handleFileChange(
                "basicInfo",
                "profileImageBase64",
                e.target.files[0]
              );
            }}
            className="w-full cursor-pointer rounded px-3 py-2 text-sm focus:outline-none"
          />
          <p className="font-medium text-gray-600">Profile Picture</p>
          <p className="text-xs text-gray-600 mt-1">
            Drag & drop or click to browse
          </p>
        </label>
      </div>

      {/* Professional Info */}
      <div className="border border-gray-300 rounded-md p-6">
        <h2 className="text-gray-700 font-medium mb-4">Professional Info</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Designation
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.professionalInfo.designation}
              onChange={(e) =>
                handleChange("professionalInfo", "designation", e.target.value)
              }
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Total Experience *
            </label>
            <input
              type="number"
              className="w-full border-gray-300 border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.professionalInfo.totalExperience}
              onChange={(e) =>
                handleChange(
                  "professionalInfo",
                  "totalExperience",
                  e.target.value
                )
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="text-sm text-gray-600 block mb-1">City *</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.professionalInfo.city}
              onChange={(e) =>
                handleChange("professionalInfo", "city", e.target.value)
              }
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">State *</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.professionalInfo.state}
              onChange={(e) =>
                handleChange("professionalInfo", "state", e.target.value)
              }
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">
              Country *
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
              value={infoData.professionalInfo.country}
              onChange={(e) =>
                handleChange("professionalInfo", "country", e.target.value)
              }
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-sm text-gray-600 block mb-1">
            Executive Summary *
          </label>
          <textarea
            rows={4}
            value={infoData.professionalInfo.executiveSummary}
            onChange={(e) =>
              handleChange(
                "professionalInfo",
                "executiveSummary",
                e.target.value
              )
            }
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
          ></textarea>
        </div>
      </div>
      <div className="absolute">
        © 2025, Crafted by <strong>Perisync Technologies </strong> for{" "}
        <strong>Hyqoo</strong>{" "}
      </div>
    </div>
  );
}
export default InfoForm;

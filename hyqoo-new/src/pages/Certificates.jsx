import React, { useState } from "react";

const Certificates = ({ infoData, setInfoData, isViewMode }) => {
  const forms = infoData.candidateCertificate;

  console.log("forms", forms.length);

  // const handleAddClick = () => {
  //   const updated = [...forms];
  //   updated.push({
  //     name: "",
  //     organization: "",
  //     issued_date: "",
  //     expiry_date: "",
  //     logo_base64: "",
  //     credential_URL: "",
  //     serial_number: "",
  //     sortOrder: forms.length + 1,
  //   });

  //   console.log("certifaddupdated", updated);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateCertificate: updated,
  //   }));
  // };

  const handleAddClick = () => {
    setInfoData((prev) => ({
      ...prev,
      candidateCertificate: [
        ...prev.candidateCertificate,
        {
          organization: "",
          issued_date: "",
          expiry_date: "",
          logo_base64: "",
          credential_URL: "",
          serial_number: "",
          sortOrder: forms.length + 1,
        },
      ],
    }));
  };

  // const handleRemoveForm = (index) => {
  //   const updatedForms = [...forms];
  //   updatedForms.splice(index, 1);

  //   console.log("removecertifiupdated", updatedForms);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateCertificate: updatedForms,
  //   }));
  // };

  const handleRemoveForm = (index) => {
    setInfoData((prev) => ({
      ...prev,
      candidateCertificate: prev.candidateCertificate.filter(
        (_, i) => i !== index
      ),
    }));
  };

  // const handleChange = (index, field, value) => {
  //   const updatedForms = [...forms];
  //   updatedForms[index][field] = value;

  //   console.log("certifiupdated", updatedForms);

  //   setInfoData((prev) => ({
  //     ...prev,
  //     candidateCertificate: updatedForms,
  //   }));
  // };

  const handleChange = (index, key, value) => {
    setInfoData((prev) => ({
      ...prev,
      candidateCertificate: prev.candidateCertificate.map((edu, i) =>
        i === index ? { ...edu, [key]: value } : edu
      ),
    }));
  };

  const handleFileChange = (index, file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      handleChange(index, "logo_base64", reader.result);
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white border border-gray-300 rounded-md">
      <div className="mb-4">
        <h2 className="text-lg px-6 border-gray-300 font-semibold text-gray-800 border-b py-6">
          Certificates{" "}
        </h2>

        {forms.length === 0 && (
          <div>
            <p className="text-gray-500 text-center py-5">
              No Certificates added.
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
        )}

        <div className="space-y-6 px-6 py-4">
          {forms.map((form, index) => (
            <div
              key={index}
              className="p-6 border-b border-gray-300 bg-white rounded-md "
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Certificate Name
                  </label>
                  <input
                    type="text"
                    disabled={isViewMode}
                    value={form.name}
                    onChange={(e) =>
                      handleChange(index, "name", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Organization
                  </label>
                  <input
                    type="text"
                    value={form.organization}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "organization", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Issued Date
                  </label>
                  <input
                    type="date"
                    disabled={isViewMode}
                    value={form.issued_date}
                    onChange={(e) =>
                      handleChange(index, "issued_date", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Expired Date
                  </label>
                  <input
                    type="date"
                    value={form.expiry_date}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "expiry_date", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Logo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isViewMode}
                    onChange={(e) => handleFileChange(index, e.target.files[0])}
                    className="w-full cursor-pointer border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Credential URL
                  </label>
                  <input
                    type="text"
                    value={form.credential_URL}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "credential_URL", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 mt-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">
                    Serial Number
                  </label>
                  <input
                    type="text"
                    value={form.serial_number}
                    disabled={isViewMode}
                    onChange={(e) =>
                      handleChange(index, "serial_number", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="text-end">
                <button
                  className="cursor-pointer text-orange-600 py-1 hover:bg-orange-50 text-md border border-orange-600 px-3 rounded-md mt-3"
                  onClick={() => handleRemoveForm(index)}
                  disabled={isViewMode}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {forms.length > 0 && (
            <div className="">
              <button
                className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition cursor-pointer"
                onClick={handleAddClick}
                disabled={isViewMode}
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

export default Certificates;

import React, { useEffect, useState } from "react";
import { Edit, Trash } from "lucide-react";
import HeaderImage from "../assets/Header.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const HeadersTab = () => {
  const [showHeaderForm, setShowHeaderForm] = useState(false);
  const [headerField, setHeaderField] = useState(() => {
    const saved = localStorage.getItem("headerField");
    return saved
      ? JSON.parse(saved)
      : [{ Header: "", Value: "", Request: false, Response: false }];
  });
  const [headers, setHeaders] = useState(() => {
    const saved = localStorage.getItem("headers");
    return saved ? JSON.parse(saved) : [];
  });
  const [editData, setEditData] = useState(null);
  const [currValue, setCurrValue] = useState({
    Header: "",
    Value: "",
    Request: false,
    Response: false,
  });

  useEffect(() => {
    localStorage.setItem("headerField", JSON.stringify(headerField));
  }, [headerField]);

  useEffect(() => {
    localStorage.setItem("headers", JSON.stringify(headers));
  }, [headers]);

  const handleAddHeader = () => {
    setShowHeaderForm(true);
  };

  const handleChange = (e, key, idx) => {
    const value =
      key === "Request" || key === "Response"
        ? e.target.checked
        : e.target.value;
    setHeaderField((prev) => {
      const newArr = [...prev];
      newArr[idx][key] = value;
      return newArr;
    });
  };

  const handleUpdate = () => {
    setHeaders((prev) => [...prev, ...headerField]);
    setHeaderField([
      { Header: "", Value: "", Request: false, Response: false },
    ]);
    toast.success("Successfully Added");
  };

  const AddField = () => {
    setHeaderField([...headerField, { Header: "", Value: "" }]);
  };

  const fieldEmpty = () => {
    const lastItem = headerField[headerField.length - 1];
    return !(lastItem.Header.trim() && lastItem.Value.trim());
  };

  const AllFieldCheck = () =>
    headerField.some((item) => !item.Header.trim() || !item.Value.trim());

  const HandleEdit = (ind) => {
    if (editData !== null) {
      return;
    }
    setEditData(ind);
    setCurrValue({ ...headers[ind] });
  };

  const handleSave = () => {
    setHeaders((prev) =>
      prev.map((s, idx) => (idx === editData ? currValue : s))
    );
    setEditData(null);
    toast.success("Updated Successfully");
  };

  const handleDelete = (idx) => {
    if (editData !== null) {
      return;
    }
    if (confirm("Are you sure to delete header ?")) {
      setHeaders((prev) => prev.filter((s, i) => i !== idx));
      toast.success("Deleted Successfully");
    }
  };

  return (
    <div>
      {!showHeaderForm && (
        <div>
          <div className="flex items-center justify-center mb-5">
            <img
              src={HeaderImage}
              alt="Header"
              className="w-40 sm:w-56 md:w-64 h-auto"
            />
          </div>
          <p className="flex items-center justify-center mb-10 text-gray-600 text-center text-sm sm:text-base">
            No headers found
          </p>
          <div className="flex items-center justify-center">
            <button
              className="bg-blue-600 text-white px-3 py-2 rounded-md text-xs sm:text-sm md:text-sm cursor-pointer hover:bg-blue-500"
              onClick={() => handleAddHeader()}
            >
              Add Headers
            </button>
          </div>
        </div>
      )}

      {showHeaderForm && (
        <div>
          <div className="border border-gray-300 rounded-md overflow-x-auto">
            {headers.map((header, index) => (
              <div key={index} className="min-w-[700px]">
                <div className="px-4 sm:px-6 md:px-10 py-4 sm:py-5 md:py-6 flex flex-wrap md:flex-nowrap justify-between gap-4 sm:gap-6 md:gap-8">
                  <input type="checkbox" className="w-5 sm:w-6 md:w-9" />
                  <div className="relative w-full">
                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                      Header Key
                    </p>
                    {editData !== index ? (
                      <div className="py-2 sm:py-3 px-3 sm:px-4 border rounded-md border-gray-300 text-sm sm:text-base">
                        {header.Header}
                      </div>
                    ) : (
                      <input
                        className="border border-gray-300 px-3 sm:px-4 py-2 sm:py-3 w-full rounded-md text-sm sm:text-base"
                        value={currValue.Header}
                        onChange={(e) =>
                          setCurrValue((prev) => ({
                            ...prev,
                            Header: e.target.value,
                          }))
                        }
                      />
                    )}
                  </div>
                  <div className="relative w-full">
                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                      Value
                    </p>
                    {editData !== index ? (
                      <div className="py-2 sm:py-3 px-3 sm:px-4 border rounded-md border-gray-300 text-sm sm:text-base">
                        {header.Value}
                      </div>
                    ) : (
                      <input
                        className="border border-gray-300 px-3 sm:px-4 py-2 sm:py-3 w-full rounded-md text-sm sm:text-base"
                        value={currValue.Value}
                        onChange={(e) =>
                          setCurrValue((prev) => ({
                            ...prev,
                            Value: e.target.value,
                          }))
                        }
                      />
                    )}
                  </div>
                  <div className="flex items-center">
                    <div className="flex gap-2 sm:gap-3 text-gray-600 text-xs sm:text-sm">
                      <input
                        type="checkbox"
                        className="w-4 cursor-pointer"
                        checked={
                          editData === index
                            ? currValue.Request
                            : header.Request
                        }
                        onChange={(e) =>
                          editData === index &&
                          setCurrValue((prev) => ({
                            ...prev,
                            Request: e.target.checked,
                          }))
                        }
                        disabled={editData !== index}
                      />
                      <label>Request</label>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex gap-2 sm:gap-3 text-gray-600 text-xs sm:text-sm">
                      <input
                        type="checkbox"
                        className="w-4 cursor-pointer"
                        checked={
                          editData === index
                            ? currValue.Response
                            : header.Response
                        }
                        onChange={(e) =>
                          editData === index &&
                          setCurrValue((prev) => ({
                            ...prev,
                            Response: e.target.checked,
                          }))
                        }
                        disabled={editData !== index}
                      />
                      <label>Response</label>
                    </div>
                  </div>
                  <div className="flex items-center px-2 sm:px-3 rounded-full cursor-pointer py-1 sm:py-2 hover:bg-gray-100">
                    {editData !== index ? (
                      <Edit size={18} onClick={() => HandleEdit(index)} />
                    ) : (
                      <div className="flex gap-1 sm:gap-2">
                        <button
                          className="border border-blue-600 rounded-md px-2 py-1 text-xs sm:text-sm text-blue-600 cursor-pointer hover:bg-blue-50"
                          onClick={() => handleSave(index)}
                        >
                          Save
                        </button>
                        <button
                          className="border rounded-md text-gray-600 border-gray-300 hover:bg-gray-100 cursor-pointer px-2 py-1 text-xs sm:text-sm"
                          onClick={() => setEditData(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center px-2 sm:px-3 rounded-full cursor-pointer hover:bg-gray-100 py-1 sm:py-2 text-red-600">
                    <Trash size={18} onClick={() => handleDelete(index)} />
                  </div>
                </div>
              </div>
            ))}

            {headerField.map((item, index) => (
              <div key={index} className="min-w-[700px]">
                <div className="px-4 sm:px-6 md:px-10 py-4 sm:py-5 md:py-6 flex flex-wrap md:flex-nowrap justify-between gap-4 sm:gap-6 md:gap-8">
                  <input type="checkbox" className="w-6 sm:w-8 md:w-12" />
                  <div className="relative w-full">
                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                      Header Key
                    </p>
                    <input
                      className="border-2 border-blue-600 rounded-md py-2 sm:py-3 w-full focus:outline-none focus:ring-2 ring-blue-600 text-sm sm:text-base px-3 sm:px-4"
                      type="text"
                      value={headerField[index].Header}
                      onChange={(e) => handleChange(e, "Header", index)}
                    />
                  </div>
                  <div className="relative w-full">
                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                      Value
                    </p>
                    <input
                      className="border-2 border-blue-600 rounded-md py-2 sm:py-3 w-full focus:outline-none focus:ring-2 ring-blue-600 text-sm sm:text-base px-3 sm:px-4"
                      type="text"
                      value={headerField[index].Value}
                      onChange={(e) => handleChange(e, "Value", index)}
                    />
                  </div>
                  <input
                    type="checkbox"
                    className="w-5 sm:w-6 md:w-12 cursor-pointer"
                    checked={item.Request}
                    onChange={(e) => handleChange(e, "Request", index)}
                  />
                  <label className="flex items-center text-xs sm:text-sm text-gray-500">
                    Request
                  </label>
                  <input
                    type="checkbox"
                    className="w-5 sm:w-6 md:w-12 cursor-pointer"
                    checked={item.Response}
                    onChange={(e) => handleChange(e, "Response", index)}
                  />
                  <label className="flex items-center text-xs sm:text-sm text-gray-500">
                    Response
                  </label>
                </div>
              </div>
            ))}

            <div className="border-t border-gray-300 px-4 sm:px-6 md:px-10 py-4 sm:py-5 md:py-6">
              <div>
                <button
                  className={`px-3 sm:px-4 rounded-md border-blue-500 text-xs sm:text-sm border py-1 cursor-pointer ${
                    AllFieldCheck()
                      ? "text-gray-600 border-gray-300"
                      : "border-blue-600 hover:bg-blue-50 text-blue-600"
                  }`}
                  onClick={() => AddField()}
                  disabled={fieldEmpty()}
                >
                  Add new header
                </button>
              </div>
            </div>
          </div>
          <div className="border border-gray-300 space-x-2 sm:space-x-4 text-end py-3 sm:py-4 px-4 sm:px-6 md:px-10 mt-5 shadow-md">
            <button
              className="hover:bg-gray-200 rounded-md text-xs sm:text-sm text-gray-600 cursor-pointer px-2 sm:px-3 py-1 sm:py-2"
              onClick={() => setShowHeaderForm(false)}
            >
              Cancel
            </button>
            <button
              className={`text-xs sm:text-sm text-white px-2 sm:px-3 py-1 sm:py-2 rounded-md cursor-pointer ${
                AllFieldCheck()
                  ? "bg-gray-400"
                  : "bg-blue-600 hover:bg-blue-500"
              }`}
              onClick={() => handleUpdate()}
              disabled={AllFieldCheck()}
            >
              Update
            </button>
          </div>
        </div>
      )}
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default HeadersTab;

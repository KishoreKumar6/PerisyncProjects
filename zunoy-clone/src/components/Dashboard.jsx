import React, { useState } from "react";
import MockAPI from "../assets/MockAPI.png";
import ZunoyLogo from "../assets/zunoyLogo1.png";
import {
  Sidebar,
  Moon,
  Bell,
  User,
  Layers,
  Globe,
  Edit,
  Trash,
} from "lucide-react";
import HeaderImage from "../assets/Header.png";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("projects");
  const [globalTab, setGlobalTab] = useState("Headers");
  const [showHeaderForm, setShowHeaderForm] = useState(false);
  const [headerField, setHeaderField] = useState([
    {
      Header: "",
      Value: "",
    },
  ]);
  const [headers, setHeaders] = useState([]);
  const [editData, setEditData] = useState(false);
  const [currValue, setCurrValue] = useState({ Header: "", Value: "" });

  console.log("header", headerField);

  const handleAddHeader = () => {
    setShowHeaderForm(true);
  };

  // const handleChange = (key, value) => {
  //   setHeaderField((prev) => {
  //     return [{ ...prev, [key]: value }];
  //   });
  // };

  const handleChange = (e, key, idx) => {
    setHeaderField((prev) => {
      const newArr = [...prev];
      newArr[idx][key] = e.target.value;
      return newArr;
    });
  };

  const handleUpdate = () => {
    console.log(headerField);
    setHeaders((prev) => {
      return [...prev, ...headerField];
    });
    setHeaderField([
      {
        Header: "",
        Value: "",
      },
    ]);
  };

  const AddField = () => {
    console.log("add new header field logs");
    console.log("header", headerField.length);

    setHeaderField([...headerField, { Header: "", Value: "" }]);
    console.log("HeaderField", headerField);
  };

  const fieldEmpty = () => {
    const lastItem = headerField[headerField.length - 1];
    console.log("lastItem", lastItem);
    return !(lastItem.Header.trim() && lastItem.Value.trim());
  };

  const AllFieldCheck = () => {
    return headerField.some(
      (item) => !item.Header.trim() || !item.Value.trim()
    );
  };

  const HandleEdit = (ind) => {
    setEditData(ind);
    setCurrValue({ ...headers[ind] });
  };
  console.log("currValue", currValue);

  const handleSave = () => {
    setHeaders((prev) =>
      prev.map((s, idx) => (idx === editData ? currValue : s))
    );
    setEditData(null);
  };

  const handleDelete = (idx) => {
    setHeaders((prev) => prev.filter((s, i) => i !== idx));
  };

  return (
    <div>
      <div className="py-1 px-4 flex justify-between border-b border-gray-300">
        <div className="flex gap-4 items-center">
          <img src={ZunoyLogo} className="w-7 h-7" alt="Zunoy Logo" />
          <img src={MockAPI} className="w-40 h-7" alt="Mock API" />
          <div className="border-l border-gray-400 pl-4">
            <p className="text-xs text-gray-600">Workspace</p>
            <p className="text-xs text-blue-700 font-bold">
              My First Workspace
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1">
            <Sidebar
              size={30}
              strokeWidth={2}
              className="text-gray-500 cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1"
            />
          </div>
          <div>
            {" "}
            <Moon
              size={30}
              strokeWidth={2}
              className="cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1 text-gray-500 "
            />
          </div>
          <div>
            {" "}
            <Bell
              size={30}
              className="cursor-pointer hover:bg-gray-100 rounded-full px-1 py-1 text-gray-500 "
            />
          </div>
          <div>
            {" "}
            <User
              size={25}
              strokeWidth={2}
              className="cursor-pointer hover:bg-gray-100 rounded-full text-gray-500 "
            />
          </div>
        </div>
      </div>

      <div className="border-b border-gray-300 px-4">
        <div className="flex gap-6 py-2">
          <button
            onClick={() => setActiveTab("projects")}
            className={`py-2 rounded-md cursor-pointer text-gray-600 text-xs font-medium hover:bg-gray-100 px-4  ${
              activeTab === "projects" ? "bg-gray-100" : ""
            }`}
          >
            <div className="flex gap-2 cursor-pointer">
              <span>
                <Globe
                  size={15}
                  className={` ${
                    activeTab === "projects" ? "text-blue-600" : "text-gray-600"
                  }`}
                />
              </span>
              <label
                className={` ${
                  activeTab === "projects"
                    ? " text-black font-semibold cursor-pointer"
                    : "cursor-pointer"
                }`}
              >
                Projects
              </label>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("global")}
            className={`py-2 rounded-md cursor-pointer text-gray-600 text-xs font-medium hover:bg-gray-100 px-3  ${
              activeTab === "global" ? "bg-gray-100 text-black " : ""
            }`}
          >
            <div className="flex gap-4 cursor-pointer">
              <span>
                <Layers
                  size={15}
                  className={` ${
                    activeTab === "global" ? "text-blue-600" : "text-gray-600"
                  }`}
                />
              </span>
              <label
                className={` ${
                  activeTab === "global"
                    ? " text-black font-semibold cursor-pointer"
                    : "cursor-pointer"
                }`}
              >
                {" "}
                Global Definitions
              </label>
            </div>
          </button>
        </div>
      </div>

      <div className="p-6">
        {activeTab === "projects" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Projects</h2>
            <p className="text-gray-600">Projects Page</p>
          </div>
        )}
        {activeTab === "global" && (
          <div className="px-30 ">
            <h2 className="text-3xl font-extrabold mb-2 ">
              Global Definitions
            </h2>
            <div className="border-b border-gray-300 space-x-5 text-xs mt-7">
              <button
                onClick={() => setGlobalTab("Headers")}
                className={`pb-2 cursor-pointer ${
                  globalTab === "Headers"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600"
                }`}
              >
                Headers
              </button>

              <button
                className={`pb-2 cursor-pointer ${
                  globalTab === "Data Bucket"
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600"
                }`}
                onClick={() => setGlobalTab("Data Bucket")}
              >
                Data Bucket
              </button>
              <button
                className={`pb-2 cursor-pointer ${
                  globalTab === "Media"
                    ? "text-blue-600 border-b-2 border-blue-600 "
                    : "text-gray-600"
                }`}
                onClick={() => setGlobalTab("Media")}
              >
                Media
              </button>
            </div>

            <div className="mt-12">
              {/* Header */}
              {globalTab === "Headers" && (
                <div>
                  <div>
                    {!showHeaderForm && (
                      <div>
                        <div className="flex items-center justify-center mb-5">
                          <img
                            src={HeaderImage}
                            alt="Header"
                            className="w-55 h-auto"
                          />
                        </div>
                        <p className="flex items-center justify-center mb-10 text-gray-600 ">
                          No headers found
                        </p>
                        <div className="flex items-center justify-center">
                          <button
                            className="bg-blue-600 font-semibold text-white px-4 py-2 rounded-md text-xs cursor-pointer hover:bg-blue-500"
                            onClick={handleAddHeader}
                          >
                            Add Headers
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    {showHeaderForm && (
                      <div>
                        <div className="border border-gray-300 rounded-md">
                          {headers.map((header, index) => {
                            return (
                              <div key={index}>
                                <div className="px-10 py-6 flex justify-between gap-8">
                                  <input
                                    type="checkbox"
                                    className="w-9"
                                  ></input>
                                  <div className="relative w-full">
                                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                                      Header Key
                                    </p>
                                    {editData !== index && (
                                      <div className="py-3 px-4 border rounded-md border-gray-300">
                                        {header.Header}
                                      </div>
                                    )}
                                    {editData === index && (
                                      <input
                                        className="border border-gray-300 px-4 py-3 w-full rounded-md"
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
                                    {editData !== index && (
                                      <div className="py-3 px-4 border rounded-md border-gray-300">
                                        {header.Value}
                                      </div>
                                    )}
                                    {editData === index && (
                                      <input
                                        className="border border-gray-300 px-4 py-3 w-full rounded-md"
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
                                  <div className="flex items-center px-3 rounded-full cursor-pointer hover:bg-gray-100 py-2">
                                    {editData !== index && (
                                      <Edit
                                        size={20}
                                        onClick={() => {
                                          HandleEdit(index);
                                        }}
                                      />
                                    )}
                                    {editData === index && (
                                      <button
                                        className="border border-blue-600 rounded px-2 py-1 text-sm text-blue-600 cursor-pointer hover:bg-blue-50"
                                        onClick={() => handleSave(index)}
                                      >
                                        Save
                                      </button>
                                    )}
                                  </div>
                                  <div className="flex items-center px-3 rounded-full cursor-pointer hover:bg-gray-100 py-2 text-red-600">
                                    <Trash
                                      size={20}
                                      onClick={() => handleDelete(index)}
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                          {headerField.map((item, index) => {
                            return (
                              <div key={index}>
                                <div className="px-10 py-6 flex justify-between gap-8">
                                  <input
                                    type="checkbox"
                                    className="w-12"
                                  ></input>
                                  <div className="relative w-full">
                                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                                      Header Key
                                    </p>

                                    <input
                                      className="border-2 border-blue-600 rounded-md py-3 w-full focus:outline-none focus:ring-2 ring-blue-600 text-[70%]text-gray-700 px-4"
                                      type="text"
                                      value={headerField[index].Header}
                                      onChange={(e) => {
                                        handleChange(e, "Header", index);
                                      }}
                                    ></input>
                                  </div>
                                  <div className="relative w-full">
                                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                                      Value
                                    </p>
                                    <input
                                      className="border-2 border-blue-600 rounded-md py-3 w-full focus:outline-none focus:ring-2 ring-blue-600 text-[70%]text-gray-700 px-4"
                                      type="text"
                                      value={headerField[index].Value}
                                      onChange={(e) => {
                                        handleChange(e, "Value", index);
                                      }}
                                    ></input>
                                  </div>
                                  <input
                                    type="checkbox"
                                    className="w-12"
                                  ></input>
                                  <label className="flex items-center text-sm text-gray-500">
                                    Request
                                  </label>
                                  <input
                                    type="checkbox"
                                    className="w-12"
                                  ></input>
                                  <label className="flex items-center text-sm text-gray-500">
                                    Response
                                  </label>
                                </div>
                              </div>
                            );
                          })}

                          <div className="border-t border-gray-300 px-10 py-6">
                            <div>
                              <button
                                className={`px-4 rounded-md border-blue-500 text-sm border py-1  cursor-pointer ${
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
                        <div className="border border-gray-300 space-x-5 text-end py-4 px-10 mt-5 shadow-md">
                          <button className="hover:bg-gray-200 rounded-md text-sm text-gray-600 cursor-pointer px-3 py-2">
                            Cancel
                          </button>
                          <button
                            className={`text-sm text-white px-3 py-1 rounded-md cursor-pointer ${
                              AllFieldCheck()
                                ? "bg-gray-400"
                                : "bg-blue-600 hover:bg-blue-500"
                            }
                            `}
                            onClick={handleUpdate}
                            disabled={AllFieldCheck()}
                          >
                            Update
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Data bucket */}
              {globalTab === "Data Bucket" && <div>Data Bucket</div>}
              {/* Media */}
              {globalTab === "Media" && <div>Media</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

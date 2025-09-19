import React, { useState } from "react";
import { Edit, Trash } from "lucide-react";
import HeaderImage from "../assets/Header.png";

const HeadersTab = () => {
  const [showHeaderForm, setShowHeaderForm] = useState(false);
  const [headerField, setHeaderField] = useState([{ Header: "", Value: "" }]);
  const [headers, setHeaders] = useState([]);
  const [editData, setEditData] = useState(null);
  const [currValue, setCurrValue] = useState({ Header: "", Value: "" });

  console.log("header", headerField);
  // const handleChange = (key, value) => {
  //   setHeaderField((prev) => {
  //     return [{ ...prev, [key]: value }];
  //   });
  // };

  const handleAddHeader = () => {
    setShowHeaderForm(true);
  };
  const handleChange = (e, key, idx) => {
     console.log("e",e)
    setHeaderField((prev) => {
      const newArr = [...prev];
      newArr[idx][key] = e.target.value;
      return newArr;
    });
  };

  const handleUpdate = () => {
    console.log(headerField);
    setHeaders((prev) => [...prev, ...headerField]);
    setHeaderField([{ Header: "", Value: "" }]);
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

  const AllFieldCheck = () =>
    headerField.some((item) => !item.Header.trim() || !item.Value.trim());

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
      {!showHeaderForm && (
        <div>
          <div className="flex items-center justify-center mb-5">
            <img src={HeaderImage} alt="Header" className="w-55 h-auto" />
          </div>
          <p className="flex items-center justify-center mb-10 text-gray-600 ">
            No headers found
          </p>
          <div className="flex items-center justify-center">
            <button
              className="bg-blue-600 font-semibold text-white px-4 py-2 rounded-md text-xs cursor-pointer hover:bg-blue-500"
              onClick={() => handleAddHeader()}
            >
              Add Headers
            </button>
          </div>
        </div>
      )}

      {showHeaderForm && (
        <div>
          <div className="border border-gray-300 rounded-md">
            {headers.map((header, index) => (
              <div key={index}>
                <div className="px-10 py-6 flex justify-between gap-8">
                  <input type="checkbox" className="w-9"></input>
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
                      <Edit size={20} onClick={() => HandleEdit(index)} />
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
                    <Trash size={20} onClick={() => handleDelete(index)} />
                  </div>
                </div>
              </div>
            ))}

            {headerField.map((item, index) => (
              <div key={index}>
                <div className="px-10 py-6 flex justify-between gap-8">
                  <input type="checkbox" className="w-12"></input>
                  <div className="relative w-full">
                    <p className="absolute text-xs text-blue-600 px-4 top-1 font-medium">
                      Header Key
                    </p>
                    <input
                      className="border-2 border-blue-600 rounded-md py-3 w-full focus:outline-none focus:ring-2 ring-blue-600 text-[70%]text-gray-700 px-4"
                      type="text"
                      value={headerField[index].Header}
                      onChange={(e) => handleChange(e, "Header", index)}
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
                      onChange={(e) => handleChange(e, "Value", index)}
                    ></input>
                  </div>
                  <input type="checkbox" className="w-12"></input>
                  <label className="flex items-center text-sm text-gray-500">
                    Request
                  </label>
                  <input type="checkbox" className="w-12"></input>
                  <label className="flex items-center text-sm text-gray-500">
                    Response
                  </label>
                </div>
              </div>
            ))}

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
              }`}
              onClick={() => handleUpdate()}
              disabled={AllFieldCheck()}
            >
              Update
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeadersTab;

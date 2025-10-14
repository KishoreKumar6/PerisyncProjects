import React, { useEffect, useState } from "react";
import axios from "axios";
import { Crown } from "lucide-react";
import { useParams } from "react-router-dom";

const FormSettings = ({ data, setData }) => {
  const [formName, setFormName] = useState("");
  const [tags, setTags] = useState([]);
  const [inputTag, setInputTag] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA1MDk1NDMsImlhdCI6MTc2MDMyOTU0M30.bsZ-2SFqKbQjwVSNiCo7MQcTqykiQyDSWXqCVGPKH0p_jsTT76hF30eeyDoiKAMKci8xmSjziaXkdICw8XlK1g";
      try {
        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (res.data) {
          setFormName(res.data.name || "");
          setTags(res.data.tags || []);
        }
      } catch (err) {
        console.error("Error fetching form data:", err);
      }
    };
    fetchData();
  }, []);

  // console.log("data11", data.name);
  // useEffect(() => {
  //   if (data) {
  //     setFormName(data.name || "");
  //     setInputTag(data.tags || []);
  //   }
  // }, [data]);

  const updateFormData = async (updatedData) => {
    const token =
      "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA1MDk1NDMsImlhdCI6MTc2MDMyOTU0M30.bsZ-2SFqKbQjwVSNiCo7MQcTqykiQyDSWXqCVGPKH0p_jsTT76hF30eeyDoiKAMKci8xmSjziaXkdICw8XlK1g";
    try {
      setLoading(true);
      await axios.put(
        `https://dev-api.zunoy.com/api/v1/zf/project/322/form/update/settings`,
        updatedData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    } catch (err) {
      console.error("Error updating data:", err);
    } finally {
      setLoading(false);
    }
  };

  // const handleFormNameChange = (e) => {
  //   const value = e.target.value;

  //   const updatedTags = [...tags, inputTag.trim()];
  //   setFormName(value);

  //   updateFormData({
  //     name: formName,
  //     tags: updatedTags,
  //     alert: true,
  //     alertInfo: {
  //       bulkAlert: true,
  //       email: false,
  //       members: [],
  //       notification: true,
  //     },
  //     id: Number(id),
  //     reCaptcha: false,
  //     reCaptchaSecret: "",
  //     redirectUrl: "",
  //   });
  // };

  // const handleAddTag = (e) => {
  //   if (e.key === "Enter" && inputTag.trim() !== "") {
  //     e.preventDefault();
  //     if (!tags.includes(inputTag.trim())) {
  //       const updatedTags = [...tags, inputTag.trim()];
  //       setTags(updatedTags);
  //       setInputTag("");
  //       updateFormData({
  //         name: formName,
  //         tags: updatedTags,
  //         alert: true,
  //         alertInfo: {
  //           bulkAlert: true,
  //           email: false,
  //           members: [],
  //           notification: true,
  //         },
  //         id: Number(id),
  //         reCaptcha: false,
  //         reCaptchaSecret: "",
  //         redirectUrl: "",
  //       });
  //       setData({ ...data, name: formName });
  //     }
  //   }
  // };

  // const handleRemoveTag = (tagToRemove) => {
  //   const updatedTags = tags.filter((tag) => tag !== tagToRemove);
  //   setTags(updatedTags);
  //   updateFormData({
  //     name: formName,
  //     tags: updatedTags,
  //     alert: true,
  //     alertInfo: {
  //       bulkAlert: true,
  //       email: false,
  //       members: [],
  //       notification: true,
  //     },
  //     id: Number(id),
  //     reCaptcha: false,
  //     reCaptchaSecret: "",
  //     redirectUrl: "",
  //   });
  // };

  // Save button handler
  const handleSave = () => {
    const updatedData1 = {
      ...data,
      name: formName,
    };

    const updatedTags = tags.filter((tag) => tag.trim() !== "");
    const updatedData = {
      name: formName,
      tags: updatedTags,
      alert: true,
      alertInfo: {
        bulkAlert: true,
        email: false,
        members: [],
        notification: true,
      },
      id: Number(id),
      reCaptcha: false,
      reCaptchaSecret: "",
      redirectUrl: "",
    };

    updateFormData(updatedData);
    setData(updatedData1);
  };

  const handleCancel = () => {
    setFormName(data.name || "");
    setTags(data.tags || []);
    setInputTag("");
  };

  const handleFormNameChange = (e) => {
    setFormName(e.target.value);
  };

  const handleAddTag = (e) => {
    if (e.key === "Enter" && inputTag.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(inputTag.trim())) {
        setTags([...tags, inputTag.trim()]);
        setInputTag("");
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="w-full flex justify-center">
      <div className="bg-white w-full rounded-lg border border-gray-300 p-6">
        {/* FORM NAME */}
        <section className="border-b border-gray-300 pb-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Form Name
          </h2>
          <div className="lg:flex justify-between ">
            <p className=" text-gray-600 mb-3 w-full lg:w-1/2">
              Name your form for easy identification. Choose a name that
              reflects its purpose.
            </p>
            <div className="flex items-center w-full justify-end">
              <input
                type="text"
                value={formName}
                onChange={handleFormNameChange}
                placeholder="Enter form name"
                className="border border-gray-300 rounded-md w-full lg:w-[80%] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-gray-500 ml-2 text-sm">
                {formName.length}/64
              </span>
            </div>
          </div>
        </section>

        {/* CUSTOM TAGS */}
        <section className="border-b border-gray-300 pb-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Custom Tags
          </h2>
          <div className="lg:flex justify-between">
            <p className="text-gray-600 mb-3">
              Tags help categorize and identify forms for easier organization.
            </p>

            <div className="flex items-center gap-3 w-full lg:w-[57%] border border-gray-300 px-2 py-2 rounded-md focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500 justify-between">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <p
                    key={index}
                    className="flex items-center border border-blue-600 rounded-full px-3 py-1 text-sm text-blue-600"
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-2 cursor-pointer border rounded-full  text-xs px-1 text-white bg-blue-500"
                    >
                      ✕
                    </button>
                  </p>
                ))}
                <input
                  type="text"
                  placeholder="Enter your tag and Enter"
                  value={inputTag}
                  onChange={(e) => setInputTag(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="rounded-md px-3 py-1 text-sm focus:outline-0"
                />
              </div>
              <span className="text-gray-500 text-sm">{tags.length}/16</span>
            </div>
          </div>
        </section>

        {/* REDIRECT */}
        <section className="border-b border-gray-300 pb-4 mb-6">
          <div className="lg:flex justify-between items-center">
            <div>
              <div className="flex gap-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Redirect
                </h2>
                <h2 className="font-semibold flex gap-3 bg-blue-100 w-fit px-3 py-1 rounded-2xl text-sm text-blue-600">
                  {" "}
                  <Crown size={18} className="text-yellow-500" />
                  Premium Feature
                </h2>
              </div>{" "}
              <p className="text-gray-600 mt-3 lg:mb-0 mb-5">
                Redirect users to this URL after form submission.
              </p>
            </div>
            <a
              href="https://dev-account.zunoy.com/subscription/upgrade?product=FormAPI&productID=4&source=https://dev-formapi.zunoy.com/forms/347?tab=settings"
              className="bg-blue-500  text-white rounded-md px-4 py-2 text-sm font-medium cursor-pointer hover:bg-blue-700"
            >
              Upgrade
            </a>
          </div>
        </section>

        {/* CAPTCHA */}
        <section className="border-b border-gray-300 pb-4 mb-6">
          <div className="lg:flex justify-between items-center">
            <div>
              <div className="flex gap-4">
                <h2 className="text-lg font-semibold text-gray-900">CAPTCHA</h2>
                <h2 className="font-semibold flex gap-3 bg-blue-100 w-fit px-3 py-1 rounded-2xl text-sm text-blue-600">
                  {" "}
                  <Crown size={18} className="text-yellow-500" />
                  Premium Feature
                </h2>
              </div>

              <p className="text-gray-600 mt-3 mb-5 lg:mb-0">
                CAPTCHA helps prevent spam by verifying human users.
              </p>
            </div>
            <a
              href="https://dev-account.zunoy.com/subscription/upgrade?product=FormAPI&productID=4&source=https://dev-formapi.zunoy.com/forms/347?tab=settings"
              className="bg-blue-500 text-white rounded-md px-4 py-2 text-sm font-medium cursor-pointer hover:bg-blue-700"
            >
              Upgrade
            </a>
          </div>
        </section>

        {/* ALERTS */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Alerts</h2>
          <div className="lg:flex justify-between ">
            <p className="text-gray-600 mb-3">
              Enable alerts to receive notifications for new form submissions.
            </p>

            <div className="flex items-center w-[59%]  justify-between rounded-lg">
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Turn On / Off the Alerts
                </p>
                <div className="flex items-center mt-2">
                  <label className="ml-4 border px-3 py-1 rounded-md border-gray-300 text-gray-600 text-sm lg:flex hidden items-center">
                    <input
                      type="checkbox"
                      className="mr-2 cursor-pointer"
                      defaultChecked={false}
                    />
                    In Application Notification
                  </label>
                  <label className="ml-4 hidden  border px-3 py-1 rounded-md border-gray-300 text-gray-600 text-sm lg:flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2 cursor-pointer"
                      defaultChecked={false}
                    />
                    Email
                  </label>
                </div>
                <div className="text-sm text-gray-500 py-4 lg:block hidden">
                  Notify all teammates by default / turn off to select specific
                  members.
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="hidden lg:block w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </div>
          <div className="text-end">
            <button
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold px-3 py-1 rounded-md cursor-pointer mr-4"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-3 py-1 rounded-md cursor-pointer"
              onClick={handleSave}
            >
              Save
            </button>
          </div>
        </section>

        {loading && (
          <p className="text-blue-600 mt-4 text-sm font-medium">Updating...</p>
        )}
      </div>
    </div>
  );
};

export default FormSettings;

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFormData = async () => {
      try {
        const response = await axios.get(
          "https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=348"
        );
        setData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFormData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">
        Loading...
      </div>
    );
  }

  const form = data || {};
  const submissions = 1; // Example — replace with API submission count if available

  const chartData = [{ name: "13/10", Inbox: 1, Spam: 0 }];

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-6">
        {/* Total Submissions */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center">
          <h2 className="text-gray-700 font-semibold text-lg">
            Total Submission
          </h2>
          <p className="text-4xl font-bold text-blue-600 mt-2">{submissions}</p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-green-500 font-medium">1 Inbox</span>
            <span className="text-red-500 font-medium">0 Spam</span>
          </div>
        </div>

        {/* Last Submitted */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center">
          <h2 className="text-gray-700 font-semibold text-lg">
            Last Submitted on
          </h2>
          <p className="text-2xl font-bold text-blue-700 mt-2">
            an hour ago Ago
          </p>
          <p className="text-gray-500 mt-1">13th Oct 2025, 01:23 pm</p>
        </div>

        {/* Form Info */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-gray-700 font-semibold text-lg mb-3">
            Form Info
          </h2>
          <div className="text-gray-600 space-y-2">
            <p>
              <span className="font-semibold">Form ID:</span> {form.id}
            </p>
            <p>
              <span className="font-semibold">Name:</span> {form.name}
            </p>
            <p className="flex flex-col">
              <span className="font-semibold">URL:</span>
              <a
                href={form.key}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                {form.key}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Submissions Chart */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-gray-700 font-semibold text-lg">Submissions</h2>
          <button className="px-4 py-1 border rounded-md text-sm text-gray-700 hover:bg-gray-100">
            All Time
          </button>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="Inbox" fill="#34D399" barSize={80} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Creator Info */}
      <div className="bg-white rounded-xl shadow p-6 max-w-md">
        <h2 className="text-gray-700 font-semibold text-lg mb-3">
          Creator Info
        </h2>
        <div className="flex items-center gap-3">
          <img
            src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold text-gray-700">R Kishore</p>
            <p className="text-sm text-gray-500">
              kishorekumar20101999@gmail.com
            </p>
            <span className="inline-block mt-1 text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">
              Owner
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;











{/* === CONDITIONAL RENDERING START === */}
{activeTab === "OverView" && (
  submissionCount === 0 ? (
    <div>
      <div className="flex">
        {/* Left section */}
        <div className="bg-white p-6 rounded-l-md border w-[55%] border-gray-200">
          <div className="flex bg-yellow-200 rounded-2xl w-fit px-2 py-1 items-center mb-4">
            <span className="text-sm font-medium text-yellow-600 mr-2">⏳</span>
            <h2 className="text-sm font-semibold text-yellow-700">
              Awaiting First Submission
            </h2>
          </div>
          <h3 className="text-2xl font-bold mb-2">Submit Your First Form</h3>
          <p className="text-gray-600 mb-4">
            Streamline submissions, manage data easily, and stay ahead with
            powerful tools designed to simplify form handling and management.
          </p>
          <div className="mb-4">
            <input
              type="text"
              readOnly
              className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded border border-gray-300"
              value={key || ""}
              disabled
            />
          </div>
          <div className="text-sm text-gray-700 flex gap-3 bg-green-50 px-3 py-4 rounded">
            <img
              src="https://dev-formapi.zunoy.com/images/iconly-glass-tick.svg"
              className="w-5"
            />
            Once your form receives its Submission, submission list will be
            activated.
          </div>
        </div>

        {/* Right section */}
        <div className="bg-white px-7 py-6 w-[45%] border rounded-r-md border-gray-200">
          <h2 className="text-2xl font-semibold mb-4">Integration Guide</h2>
          <ul className="space-y-6">
            <li className="flex items-start">
              <div className="text-blue-500 bg-blue-200 rounded-md px-2 py-2 mr-3 text-xl">
                <Wrench size={19} />
              </div>
              <div>
                <h4 className="font-semibold">
                  Create a Form, to start your submission
                </h4>
                <p className="text-gray-600 text-sm">
                  Call this endpoint after successful executions.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="text-red-500 bg-red-200 rounded-md px-2 py-2 mr-3 text-xl">
                <RefreshCcwDot size={19} />
              </div>
              <div>
                <h4 className="font-semibold">
                  Trigger manually or via Automation tools
                </h4>
                <p className="text-gray-600 text-sm">
                  Works with Postman, Zapier, CI/CD pipelines, etc.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="text-green-500 bg-green-200 rounded-md px-2 py-2 mr-3 text-xl">
                <AlarmClock size={19} />
              </div>
              <div>
                <h4 className="font-semibold">
                  Submissions will be visible after the First submit
                </h4>
                <p className="text-gray-600 text-sm">
                  Until then, this check remains inactive.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="text-blue-500 bg-blue-100 rounded-md px-2 py-2 mr-3 text-xl">
                <FileChartColumn size={19} />
              </div>
              <div>
                <h4 className="font-semibold">
                  View Dashboards, Logs, Alerts
                </h4>
                <p className="text-gray-600 text-sm">
                  After activation, access detailed FormAPI dashboards.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Code Examples */}
      <div className="bg-white mt-10 rounded-l-md border w-full border-gray-200">
        <h1 className="text-xl font-bold px-6 py-6 border-b border-gray-200">
          Code Examples
        </h1>
        {/* Tabs */}
        <div className="relative py-2 px-5 border-gray-200 rounded-md">
          <div className="flex border-b border-gray-200 mb-4">
            {[
              "HTML",
              "AJAX",
              "React",
              "WordPress",
              "Webflow",
              "Next.js",
              "Angular",
              "Vue.js",
              "PHP",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab1(tab)}
                className={`relative cursor-pointer px-5 py-2 text-sm font-medium transition-colors duration-200 ease-in-out ${
                  activeTab1 === tab
                    ? "text-blue-600 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-blue-600"
                    : "text-gray-500 hover:text-gray-700 hover:cursor-pointer"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Code Block Rendering */}
        {renderCodeBlock(activeTab1)}
      </div>

      {/* Creator Info */}
      <div className="bg-white mt-10 rounded-l-md border w-full border-gray-200">
        <h1 className="text-xl font-bold px-6 py-6 border-b border-gray-200">
          Creator Info
        </h1>
        <div className="px-4 py-4 flex gap-5 border-b border-gray-200">
          <div>
            <img
              src={data?.admin.profilePic}
              className="w-15 rounded-full"
            />
          </div>
          <div className="mt-2 font-semibold">
            <div className="flex gap-2">
              <div>{data.admin.firstName}</div>
              <div>{data.admin.lastName}</div>
            </div>
            <div>{data.admin.email}</div>
          </div>
        </div>
        <div className="px-6 text-sm py-4">
          <p>CreatedAt</p>
          <p>
            {new Date(data.createdAt).toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "numeric",
              minute: "numeric",
            })}
          </p>
        </div>
      </div>
    </div>
  ) : (
    <div>
      <Submitted />
    </div>
  )
)}

{activeTab === "Submission" && (
  <div>
    <Submission />
  </div>
)}
{/* === CONDITIONAL RENDERING END === */}





// Save button handler
const handleSave = () => {
  const updatedTags = tags.filter(tag => tag.trim() !== ""); // clean up empty tags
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
  setData(updatedData); // sync with parent
};

// Cancel button handler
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



const handleActive = async (currentStatus) => {
  const token =
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA1MDk1NDMsImlhdCI6MTc2MDMyOTU0M30.bsZ-2SFqKbQjwVSNiCo7MQcTqykiQyDSWXqCVGPKH0p_jsTT76hF30eeyDoiKAMKci8xmSjziaXkdICw8XlK1g";

  try {
    const newStatus = !currentStatus;

    const response = await axios.put(
      `https://dev-api.zunoy.com/api/v1/zf/project/322/form/update/active`,
      {
        id: Number(id),
        toggle: newStatus,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.data) {
      setData((prev) => ({ ...prev, active: newStatus }));
    }
  } catch (err) {
    console.error("Error updating active status:", err);
  }
};



<div onClick={() => handleActive(active)}>
  {active ? (
    <span className="ml-4 flex gap-2 px-2 py-1 bg-green-100 text-green-800 text-sm rounded-2xl">
      <CircleCheck size={16} className="translate-y-0.5" />
      Active
    </span>
  ) : (
    <span className="ml-4 px-3 py-2 flex gap-2 border border-red-600 text-red-600 text-sm rounded-lg">
      <CirclePause size={16} className="translate-y-0.5" />
      Inactive
    </span>
  )}
</div>

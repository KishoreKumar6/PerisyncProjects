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
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Copy } from "lucide-react"

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [chart, setChart] = useState(null);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFormData = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA2ODk3NzQsImlhdCI6MTc2MDUwOTc3NH0.W8vG7TfKU-hrmXMIzrR08iQih9qGyiibRoxJ0Org4W2RA3i7thJpQz7OWmAxgGOy9pqEfn4AvFRup-2IDSpPjQ";

      try {
        const response = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);

        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/zf/project/322/form/analytics/statsFilter?id=${id}&filter=0&timezone=Asia/Kolkata`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setChart(res.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFormData();
  }, []);

  const getHoursAgo = (timestamp) => {
    const created = new Date(timestamp);
    const now = new Date();
    const diffMs = now - created;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return "Just now";
    if (diffHours === 1) return "1 hour ago";
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold text-gray-600">
        Loading...
      </div>
    );
  }

  console.log("spam", data.spamInfo.automatedRules.spamChecks);

  const form = data || {};
  const submissions = form.submissionCount;

  const chartData = [
    {
      name: "13/10",
      Inbox: chart.inbox,
      Spam: chart.spam,
    },
  ];

  const chartData2 = [
    {
      name: "13/10",
      Success: chart.inbox,
      Failure: chart.spam,
    },
  ];

  return (
    <div className="lg:flex">
      <div className="lg:p-6 lg:w-2/3 flex flex-col gap-6 w-full">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          {/* Total Submissions */}
          <div className="bg-white rounded-xl border border-gray-300 flex flex-col justify-center">
            <h2 className="text-gray-700 font-semibold mt-5 text-md text-center">
              Total Submission
            </h2>
            <p className="text-4xl font-bold text-[#0a66c2]  text-center">
              {submissions}
            </p>
            <div className="mt-4 text-center space-x-5 py-4 border-gray-300 border-t flex justify-around">

              <span className="font-medium flex items-center justify-center gap-2">

                <p className="w-3 h-3 bg-[#34D399]"></p>{form.submissionCount} Inbox

              </span>

              <span className=" font-medium flex items-center gap-2">
                <p className="w-3 h-3 bg-red-500"></p>
                {chart.spam} Spam
              </span>
            </div>
          </div>

          {/* Last Submitted */}
          <div className="bg-white rounded-xl border border-gray-300 p-6 flex flex-col items-center justify-center">
            <h2 className="text-gray-700 font-semibold text-md">
              Last Submitted on
            </h2>
            <p className="text-2xl font-bold text-[#0a66c2] mt-2">
              {getHoursAgo(form.createdAt)}
            </p>

            <p className=" mt-1 text-sm">
              {new Date(form.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Submissions Chart */}
        <div className="bg-white rounded-xl border border-gray-300 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gray-700 font-semibold text-lg">Submissions</h2>
            <button className="px-4 py-1 border border-blue-600 rounded-md text-sm text-blue-700 hover:bg-gray-100">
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
              <Bar dataKey="Inbox" fill="#34D399" barSize={300} />
            </BarChart>
          </ResponsiveContainer>

          <div className="flex justify-center gap-7">
            <div className="flex items-center gap-2">
              <p className="w-3 h-3 bg-[#34D399]"></p>Inbox
            </div>
            <div className="flex items-center gap-2">
              <p className="w-3 h-3 bg-red-600"></p>Spam
            </div>{" "}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-300 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-gray-700 font-semibold text-lg">
              Submission Status
            </h2>
            <button className="px-4 py-1 border border-blue-600 rounded-md text-sm text-blue-700 hover:bg-gray-100">
              All Time
            </button>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData2}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="Success" fill="blue" barSize={150} />
            </BarChart>
          </ResponsiveContainer>

          <div className="flex justify-center gap-7">
            <div className="flex items-center gap-2">
              <p className="w-3 h-3 bg-blue-700"></p>Success
            </div>
            <div className="flex items-center gap-2">
              <p className="w-3 h-3 bg-gray-300"></p>Error
            </div>{" "}
          </div>
        </div>
      </div>

      {/* Form Info */}
      <div className="lg:w-1/3 w-full">
        <div className="bg-white rounded-xl border border-gray-300 mt-6 h-[100]">
          <h2 className="text-gray-700 py-5 border-b px-4 border-gray-300 font-extrabold text-lg mb-3">
            Form Info
          </h2>
          <div className="text-gray-600 space-y-2">
            <p className="py-3 border-b px-4 border-gray-300 ">
              <span className="font-bold text-sm">Form ID </span>
              <div className="text-sm">{form.id}</div>
            </p>
            <p className="py-3 border-b px-4 border-gray-300 ">
              <span className="font-bold text-sm">Name </span>
              <div className="text-sm">{form.name}</div>
            </p>
            <p className="flex flex-col py-3 px-4 border-gray-300 border-b">
              <span className="font-semibold text-sm ">URL</span>
              <div className="flex justify-between">
                <a
                  href={form.key}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline break-all text-sm"
                >
                  {form.key}
                </a>
                <Copy
                  size={16}
                  className="cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={() => {
                    navigator.clipboard.writeText(form.key)
                    toast.success("Copied successful!");
                  }
                  }
                />
              </div>
            </p>
            <p className="py-3 px-4 border-gray-300 ">
              <span className="font-bold text-sm">Tags </span>
              <div className="text-sm ">
                {form.tags && form.tags.length > 0 ? (
                  <div className="flex gap-2 ">
                    <div className="text-blue-600 border rounded-full px-3 py-1 text-sm">
                      {form.tags[0]}

                    </div>
                    <div className="group">
                      {form.tags.length > 1 && (
                        <div className="text-blue-600 border rounded-full px-3 py-1 group text-sm">
                          +{form.tags.length - 1}
                        </div>
                      )}
                      {form.tags.length > 1 && (
                        <div className="absolute  text-white mt-1 hidden group-hover:block bg-gray-800 shadow-md rounded-md p-2 z-10">
                          {form.tags
                            .slice(1)
                            .map((item, index) => (
                              <div
                                key={index}
                                className="text-sm text-white"
                              >
                                {item}
                              </div>
                            ))}
                        </div>
                      )}</div>

                  </div>

                ) : (
                  <div className="border rounded-full px-3 py-1 text-sm text-gray-500">
                    None
                  </div>
                )}</div>
            </p>
          </div>
        </div>
        {/* Creator Info */}
        <div className="bg-white rounded-xl border border-gray-300 h-63 mt-5">
          <h2 className="text-gray-700 font-extrabold text-lg mb-3 border-b px-6 py-5 border-gray-300">
            Creator Info
          </h2>
          <div className="flex items-center gap-3 px-6">
            <img
              src={form.admin.profilePic}
              alt="profile"
              className="w-15 h-15 rounded-full"
            />
            <div>
              <p className="font-semibold text-sm text-gray-700">
                {form.admin.firstName}
              </p>
              <p className="text-sm text-gray-500">{form.admin.email} </p>
              <span className="inline-block mt-1 text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">
                Owner
              </span>
            </div>
          </div>
          <div className="border-t mt-5 py-3 border-gray-300 px-6">
            <div className="text-sm">Created At</div>
            <p className="text-gray-500 mt-1 text-sm">
              {new Date(form.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
              })}
            </p>{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

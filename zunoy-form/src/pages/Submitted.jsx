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

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [chart, setChart] = useState(null);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFormData = async () => {
      const token =
        "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA1MDk1NDMsImlhdCI6MTc2MDMyOTU0M30.bsZ-2SFqKbQjwVSNiCo7MQcTqykiQyDSWXqCVGPKH0p_jsTT76hF30eeyDoiKAMKci8xmSjziaXkdICw8XlK1g";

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

    if (diffHours < 1) return "Just now";
    if (diffHours === 1) return "1 hour ago";
    return `${diffHours} hours ago`;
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
      <div className="lg:p-6  flex flex-col gap-6 lg:w-[70%] w-full">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
          {/* Total Submissions */}
          <div className="bg-white rounded-xl border border-gray-300 flex flex-col justify-center">
            <h2 className="text-gray-700 font-semibold mt-5 text-md text-center">
              Total Submission
            </h2>
            <p className="text-4xl font-bold text-blue-600  text-center">
              {submissions}
            </p>
            <div className="mt-4 text-center space-x-5 py-4 border-gray-300 border-t">
              <span className="text-green-500  font-medium">
                {form.submissionCount} Inbox
              </span>
              <span className="text-red-500 font-medium">
                {chart.spam} Spam
              </span>
            </div>
          </div>

          {/* Last Submitted */}
          <div className="bg-white rounded-xl border border-gray-300 p-6 flex flex-col items-center justify-center">
            <h2 className="text-gray-700 font-semibold text-md">
              Last Submitted on
            </h2>
            <p className="text-2xl font-bold text-blue-500 mt-2">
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
      <div>
        <div className="bg-white rounded-xl border border-gray-300 mt-6 h-80">
          <h2 className="text-gray-700 py-5 border-b px-4 border-gray-300 font-semibold text-lg mb-3">
            Form Info
          </h2>
          <div className="text-gray-600 space-y-2">
            <p className="py-3 border-b px-4 border-gray-300 ">
              <span className="font-bold">Form ID </span>
              <div className="">{form.id}</div>
            </p>
            <p className="py-3 border-b px-4 border-gray-300 ">
              <span className="font-bold">Name </span>
              <div className="">{form.name}</div>
            </p>
            <p className="flex flex-col py-2 px-4 border-gray-300 ">
              <span className="font-semibold">URL</span>
              <a
                href={form.key}
                target="_blank"
                rel="noreferrer"
                className="hover:underline break-all"
              >
                {form.key}
              </a>
            </p>
          </div>
        </div>
        {/* Creator Info */}
        <div className="bg-white rounded-xl border border-gray-300 p-6 h-65 max-w-md mt-5">
          <h2 className="text-gray-700 font-semibold text-lg mb-3">
            Creator Info
          </h2>
          <div className="flex items-center gap-3">
            <img
              src={form.admin.profilePic}
              alt="profile"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-semibold text-gray-700">
                {form.admin.firstName}
              </p>
              <p className="text-sm text-gray-500">{form.admin.email} </p>
              <span className="inline-block mt-1 text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">
                Owner
              </span>
            </div>
          </div>
          <div className="border-t mt-5 py-3 border-gray-300 ">
            <div>Created At</div>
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

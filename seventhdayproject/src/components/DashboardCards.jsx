import { MdSettings } from "react-icons/md";
import { FiMail, FiMessageSquare, FiCheckCircle } from "react-icons/fi";
import { useState } from "react";
import { FaEdit, FaEllipsisV } from "react-icons/fa";

export default function DashboardCards() {
  const cards = [
    { title: "All Time", value: "1.457%", color: "bg-blue-50" },
    { title: "Sent Emails", value: "1.457%", color: "bg-purple-50" },
    { title: "Open Rate", value: "1.457%", color: "bg-green-50" },
    { title: "Click Rate", value: "1.457%", color: "bg-orange-50" },
  ];

  const steps = [
    { title: "Install X-Ray", time: "9:45 am" },
    { title: "Connect Email", time: "9:45 am" },
    { title: "Connect CRM", time: "9:45 am" },
    { title: "Go to Automation", time: "9:45 am" },
    { title: "Choose Plan", time: "9:45 am" },
  ];

  const emails = [
    { type: "Email", subject: "Reaching out", day: "Day 1" },
    { type: "Messages", subject: "Reaching out", day: "Day 1" },
  ];

  const inbox = [
    {
      name: "Qualified Leads",
      avatar:
        "https://images.unsplash.com/photo-1592009309602-1dde752490ae?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&w=1000&q=80",
    },
    {
      name: "Emily Butler",
      avatar:
        "https://as2.ftcdn.net/v2/jpg/02/14/74/61/1000_F_214746128_31JkeaP6rU0NzzzdFC4khGkmqc8noe6h.jpg",
    },
    {
      name: "Eugenia Bates",
      avatar: "https://jooinn.com/images/portrait-of-man-27.jpg",
    },
    {
      name: "Brett Jennings",
      avatar:
        "https://tse3.mm.bing.net/th/id/OIP.j8yd8dJ5215WbgQ0NsLzuAHaNK?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      name: "Cory Chandler",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
  ];

  const [triggers, setTriggers] = useState([
    {
      id: 1,
      name: "UTC",
      status: true,
      leads: "All Page",
      audience: "New Email Autom...",
    },
    {
      id: 2,
      name: "UTC",
      status: false,
      leads: "All Page",
      audience: "New Email Autom...",
    },
    {
      id: 3,
      name: "UTC",
      status: true,
      leads: "All Page",
      audience: "New Email Autom...",
    },
  ]);

  const toggleStatus = (id) => {
    setTriggers((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

  return (
    <>
      {/* Top Stats */}
      <div className=" bg-white px-6 py-1 rounded-xl">
        <div className="flex justify-between">
          <p className="mt-3 text-xl font-semibold">My Automation Analytics</p>
          <p className="mt-3 border text-sm text-gray-400 py-1 px-1 rounded">
            20/10/199 22/10/1999
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          {cards.map((card, i) => (
            <div key={i} className={`p-4 rounded-xl shadow-sm  ${card.color}`}>
              <p className="text-gray-500">{card.title}</p>
              <h2 className="text-2xl font-bold">{card.value}</h2>
              <p className="text-gray-400">X-Ray Leads Captured</p>
            </div>
          ))}
        </div>
      </div>

      {/* Middle Section → 3 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 my-6">
        {/* LEFT COLUMN → stacked */}
        <div className="flex flex-col gap-4">
          {/* Connect Email Outreach */}
          <div className="p-4 rounded-xl shadow-sm bg-white h-40">
            <p className="font-semibold">Connect Email Outreach</p>
            <p className="text-sm text-gray-500">
              Connect Your Accounts To Our Deliverability Tools In The
            </p>
            <button className="text-sm text-blue-500 border-1 mt-7 px-4 py-2 rounded-lg w-full">
              Connect Email
            </button>
          </div>

          {/* Activation Steps */}
          <div className="p-4 rounded-xl shadow-sm bg-white row-span-2">
            <div className="flex justify-between items-center">
              <p className="font-semibold text-xl">Activation Steps</p>
              <a href="#" className="text-sm text-blue-500">
                View All
              </a>
            </div>
            <div className="mt-4 space-y-4">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between border-b mb-6 border-gray-300"
                >
                  <div className="flex items-center gap-3 ">
                    <FiCheckCircle className="text-purple-500" />
                    <span>{step.title}</span>
                  </div>
                  <span className="text-gray-400 text-sm">{step.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hereee */}
          <div className="p-4 rounded-xl shadow-sm bg-white w-[204%] md:w-0">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-700">X-Ray Triggers</h2>
              <button className="text-sm text-blue-500">View All</button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-separate border-spacing-y-2 ">
                <thead className="text-gray-500 border-b">
                  <tr>
                    <th className="py-2 px-2">
                      <input type="checkbox" />
                    </th>
                    <th className="py-2 px-2">Name</th>
                    <th className="py-2 px-2">X-Ray status</th>
                    <th className="py-2 px-2">Capture leads from</th>
                    <th className="py-2 px-2">Audience name</th>
                    <th className="py-2 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {triggers.map((trigger) => (
                    <tr
                      key={trigger.id}
                      className="border
                      first:shadow-xl
                      border-gray-300 hover:bg-gray-50"
                    >
                      <td className="py-2 px-2">
                        <input type="checkbox" />
                      </td>
                      <td className="py-2 px-2">{trigger.name}</td>
                      <td className="py-2 px-2">
                        <label className="inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={trigger.status}
                            onChange={() => toggleStatus(trigger.id)}
                          />
                          <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-500 relative">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5"></div>
                          </div>
                        </label>
                      </td>
                      <td className="py-2 px-2">{trigger.leads}</td>
                      <td className="py-2 px-2">{trigger.audience}</td>
                      <td className="py-2 px-2 flex items-center gap-3">
                        <FaEdit className="text-blue-500 cursor-pointer" />
                        <FaEllipsisV className="text-gray-500 cursor-pointer" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN */}
        <div>
          <div className="p-4 rounded-xl shadow-sm bg-white h-40 flex flex-col justify-between">
            <div>
              <p className="font-semibold">Create New Automation</p>
              <p className="text-sm text-gray-500">
                Use our outreach automation to contact your warm leads from
                X-Ray
              </p>
            </div>
            <button className="text-sm text-blue-500 border px-4 py-2 rounded w-full">
              Create Automation
            </button>
          </div>

          {/* Email Automation */}
          <div className="p-4 rounded-xl shadow-sm bg-white mt-4">
            <div className="flex justify-between items-center">
              <p className="font-semibold text-xl">Email Automation</p>
              <a href="#" className="text-sm text-blue-500">
                View All
              </a>
            </div>
            <hr className="text-gray-300 mt-5 mb-6"></hr>
            <div className="mt-4 space-y-4">
              {emails.map((mail, i) => (
                <div
                  key={i}
                  className="p-4 border border-gray-200 rounded-xl flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    {mail.type === "Email" ? (
                      <FiMail className="text-purple-500" />
                    ) : (
                      <FiMessageSquare className="text-purple-500" />
                    )}
                    <div>
                      <p className="font-medium">{mail.type}</p>
                      <p className="text-sm text-gray-500">
                        Subject: {mail.subject}
                      </p>
                      <p className="text-[70%] text-gray-500 mt-1">
                        Hey (first_name)...
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">{mail.day}</span>
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        defaultChecked
                      />
                      <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-green-500 relative">
                        <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 transition-all peer-checked:translate-x-4"></div>
                      </div>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="p-4 rounded-xl shadow-sm bg-white">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Unicorn Inbox</p>
            <p className="border px-2 rounded border-gray-400 text-gray-700 text-sm">
              All
            </p>
          </div>
          <hr className="my-2 text-gray-300" />

          <div className="flex justify-between items-center text-gray-600 text-sm">
            <div>
              <input type="checkbox" className="cursor-pointer" />
            </div>
            <p>Select all</p>
            <div className="rounded-full border p-1 border-gray-500 cursor-pointer">
              <MdSettings size={15} />
            </div>
          </div>

          <div className="space-y-3 mt-4">
            {inbox.map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl shadow-sm flex items-start gap-3 "
              >
                <img
                  src={item.avatar}
                  alt="profile"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold">{item.name}</h3>
                    <span className="text-xs text-orange-500 font-medium bg-orange-50 px-2 py-1 rounded-lg">
                      Inbox
                    </span>
                  </div>
                  <p className="text-sm text-green-500 font-medium">Online</p>
                  <p className="text-sm text-gray-600 mt-1">
                    I'm leaving tomorrow morning, how can give you the keys?
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

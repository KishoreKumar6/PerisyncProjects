  <section className="flex justify-center mt-20">
            <div className="flex flex-wrap gap-2">
              <button class="px-3 py-1 rounded text-gray-600 hover:text-black">
                ←
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 rounded-md cursor-pointer ${
                      currentPage === pageNum
                        ? "bg-orange-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}
              <button class="px-3 py-1 rounded text-gray-600 hover:text-black">
                →
              </button>
            </div>
          </section>


  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 12;

  import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import TalentProfiles from "./components/TalentProfiles";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/dashboard/talent-profiles" />} />

        {/* Dashboard Layout */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="talent-profiles" element={<TalentProfiles />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

import React from "react";

export default function Settings() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Settings</h2>
      <p>This is the Settings page.</p>
    </div>
  );
}

import React from "react";

export default function Reports() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Reports</h2>
      <p>This is the Reports page.</p>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TalentProfiles() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    axios
      .get("https://hyqoo.perisync.work/api/v1/hq/talent/profile/list?size=10&page=1")
      .then((res) => setProfiles(res.data.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Talent Profiles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md"
          >
            <h3 className="font-semibold text-lg">{profile.name}</h3>
            <p className="text-gray-500">{profile.role}</p>
            <p className="text-gray-400 text-sm">{profile.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const menuItems = [
    { name: "Talent Profiles", path: "talent-profiles" },
    { name: "Reports", path: "reports" },
    { name: "Settings", path: "settings" },
  ];

  return (
    <aside className="w-64 bg-white border-r shadow-sm p-5">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <nav className="space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-lg font-medium ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar stays fixed */}
      <Sidebar />

      {/* Main content switches via Outlet */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TalentProfiles from "./TalentProfiles";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex mt-5 w-full">
        {/* <TalentProfiles /> */}
        <Outlet />
      </main>
    </div>
  );
}


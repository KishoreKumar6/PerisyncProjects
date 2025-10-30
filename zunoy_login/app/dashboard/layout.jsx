"use client";
import React, { useState } from "react";
import {
  MoonStar,
  Bell,
  Grip,
  User,
  FileText,
  Shield,
  Info,
  Infinity,
} from "lucide-react";
import Link from "next/link";

const layout = ({ children }) => {
  const [activeTab, setActiveTab] = useState("Support");
  const tabs = [
    { name: "All Apps", logo: <Grip size={18} />, link: "/all-apps" },
    { name: "Account", logo: <User size={18} />, link: "/account" },
    { name: "Billing", logo: <FileText size={18} />, link: "/billing" },
    {
      name: "Security",
      logo: <Shield size={18} />,
      link: "/dashboard/security",
    },
    {
      name: "Support",
      logo: <Info size={18} />,
      link: "/dashboard/support",
    },
    {
      name: "Collaborations",
      logo: <Infinity size={18} />,
      link: "/collaboration",
    },
  ];
  console.log(activeTab, "tab");
  return (
    <div className="">
      <header className="flex py-2 px-3 sticky z-50 top-0 justify-between bg-white">
        <div className="flex gap-3">
          <img src="https://zunoy.com/product-logos/zunoy.svg" />
          <img src="https://zunoy.com/product-full-logos/accounts.svg" />
        </div>
        <div className="flex gap-7 text-gray-500">
          <div className="px-1 py-1 rounded-full hover:bg-gray-100 hover:cursor-pointer">
            <MoonStar />
          </div>
          <div className="px-1 py-1 rounded-full hover:bg-gray-100 hover:cursor-pointer">
            <Bell />
          </div>
          <div className="px-1 py-1 rounded-full hover:bg-gray-100 hover:cursor-pointer">
            <User />
          </div>
        </div>
      </header>

      {/* {tabs} */}
      <div className="flex gap-4 border-t border-b border-gray-300 py-3 px-5 sticky z-50 top-12 bg-white">
        {tabs.map((tab, i) => (
          <Link
            key={i}
            href={tab.link}
            className={`flex items-center gap-5 text-black w-fit hover:bg-gray-100 rounded-md py-1 px-2 font-semibold ${
              activeTab === tab.name ? "bg-gray-100" : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.name)}
          >
            <span className="">{tab.logo}</span>
            {tab.name}
          </Link>
        ))}
      </div>
      <div>{children}</div>
    </div>
  );
};

export default layout;

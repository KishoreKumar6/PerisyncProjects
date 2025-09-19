import React, { useState } from "react";
import HeadersTab from "./HeaderTab";

const GlobalDefinitionsPage = () => {
  const [globalTab, setGlobalTab] = useState("Headers");

  return (
    <div className="px-30">
      <h2 className="text-3xl font-extrabold mb-2">Global Definitions</h2>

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
          onClick={() => setGlobalTab("Data Bucket")}
          className={`pb-2 cursor-pointer ${
            globalTab === "Data Bucket"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600"
          }`}
        >
          Data Bucket
        </button>

        <button
          onClick={() => setGlobalTab("Media")}
          className={`pb-2 cursor-pointer ${
            globalTab === "Media"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-600"
          }`}
        >
          Media
        </button>
      </div>

      <div className="mt-12">
        {globalTab === "Headers" && <HeadersTab />}
        {globalTab === "Data Bucket" && <div>Data Bucket Content</div>}
        {globalTab === "Media" && <div>Media Content</div>}
      </div>
    </div>
  );
};

export default GlobalDefinitionsPage;

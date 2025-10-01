<div className="mt-6">
  {/* Tabs */}
  <div className="flex border-b border-gray-300 space-x-6">
    {["HTML", "HTML Source", "Text", "Headers", "Raw", "HTML Check", "Link Check"].map((tab) => (
      <button
        key={tab}
        onClick={() => setActiveTab(tab)}
        className={`py-2 px-4 -mb-[1px] font-medium text-sm border-b-2 transition-all duration-200
          ${activeTab === tab
            ? "border-blue-500 text-black font-semibold"
            : "border-transparent text-gray-500 hover:text-black hover:border-gray-300"}
        `}
      >
        {tab}
      </button>
    ))}
  </div>

  {/* Tab Content */}
  <div className="mt-6 bg-white p-6 rounded-md border border-gray-200 shadow-sm">
    {activeTab === "HTML" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">HTML View</h2>
        <div dangerouslySetInnerHTML={{ __html: detailedMsg.Text }} />
      </div>
    )}

    {activeTab === "HTML Source" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">HTML Source</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap">
          {detailedMsg.Text}
        </pre>
      </div>
    )}

    {activeTab === "Text" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">Text Content</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap">
          {detailedMsg.Text}
        </pre>
      </div>
    )}

    {activeTab === "Headers" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">Email Headers</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap">
          {JSON.stringify(detailedMsg.Headers, null, 2)}
        </pre>
      </div>
    )}

    {activeTab === "Raw" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">Raw JSON</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto whitespace-pre-wrap">
          {JSON.stringify(detailedMsg, null, 2)}
        </pre>
      </div>
    )}

    {activeTab === "HTML Check" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">HTML Check</h2>
        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">✔ 92%</span>
      </div>
    )}

    {activeTab === "Link Check" && (
      <div>
        <h2 className="text-xl font-semibold mb-2">Link Check</h2>
        <p className="text-sm text-gray-600">No broken links found ✅</p>
      </div>
    )}
  </div>
</div>



// css html

import React, { useEffect, useState } from "react";

const LinkCheck = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulate fetching data from an API
  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const res = await fetch("/api/link-check"); // Replace with your actual API
        const data = await res.json();
        setLinks(data.links);
      } catch (error) {
        console.error("Error fetching link data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLinks();
  }, []);

  const getStatusText = (statusCode) => {
    if (statusCode === 0) return "Cannot connect to server";
    if (statusCode === 404) return "Not Found";
    if (statusCode === 403) return "Forbidden";
    if (statusCode === 999) return "Unknown Status";
    if (statusCode === 302) return "Found";
    return "OK";
  };

  const groupByStatus = (links) => {
    return links.reduce((acc, link) => {
      const key = `Status ${link.Status}`;
      if (!acc[key]) acc[key] = [];
      acc[key].push(link);
      return acc;
    }, {});
  };

  if (loading) return <p>Loading...</p>;

  const groupedLinks = groupByStatus(links);

  return (
    <div className="p-6 bg-gray-50 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Link Check</h2>
      <p className="text-sm text-gray-600 mb-4">Scanned {links.length} links</p>

      {Object.entries(groupedLinks).map(([status, group], index) => (
        <div key={index} className="mb-6">
          <div className="text-lg font-bold text-red-600 mb-2">
            {status} <span className="text-gray-700">({getStatusText(group[0].Status)})</span>
          </div>
          <ul className="pl-4 space-y-1">
            {group.map((link, i) => (
              <li key={i} className="text-blue-600 underline break-all">{link.URL}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default LinkCheck;


{Array.isArray(link) && link.length > 0 ? (
                                  link
                                    .filter((item) => {
                                      // If StatusCode is a string or number, filter out status 200
                                      return (
                                        item.StatusCode === 200 ||
                                        item.StatusCode === "200"
                                      );
                                    })
                                    .map((item, index) => {
                                      return (
                                        <div key={index}>
                                          <div>{item.URL}</div>
                                        </div>
                                      );
                                    })
                                ) : (
                                  <p>No links with StatusCode 200 found.</p> // No data fallback
                                )}


                                <div>
  {Array.isArray(link) && link.length > 0 ? (
    link
      .filter((item) => {
        // Check if StatusCode is either a string or number 200
        return item.StatusCode === 200 || item.StatusCode === "200";
      })
      .map((item, index) => (
        <div key={index}>
          <div>{item.URL}</div>
        </div>
      ))
  ) : (
    <p>No links with StatusCode 200 found.</p> // Show message if no links are found
  )}
</div>

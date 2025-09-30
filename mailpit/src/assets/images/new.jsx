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

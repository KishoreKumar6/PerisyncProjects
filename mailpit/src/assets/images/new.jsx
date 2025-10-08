import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  EyeOff,
  Trash,
  FileDown,
  ChevronDown,
  CornerDownLeft,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Tablet,
  Eye,
  Laptop,
  X,
} from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import { format } from "date-fns";

const MessageDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [detailedMsg, setDetailedMsg] = useState(null);
  const [device, setDevice] = useState("desktop");
  const [showCode, setShowCode] = useState(false);
  const [selectedId, setSelectedId] = useState(id);
  const [page, setPage] = useState(1);
  const [totalMessages, setTotalMessages] = useState(0);

  // Fetch single message details
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const { data } = await axios.get(`/api/v1/message/${selectedId}`);
        setDetailedMsg(data.message);
      } catch (err) {
        console.error("Error fetching message details:", err);
      }
    };
    if (selectedId) fetchDetail();
  }, [selectedId]);

  // Fetch total messages
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const { data } = await axios.get(`/api/v1/message-count`);
        setTotalMessages(data.total || 0);
      } catch (err) {
        console.error("Error fetching message count:", err);
      }
    };
    fetchCount();
  }, []);

  // Handle next/previous navigation
  const handlePrev = () => {
    if (page > 1) {
      setPage((p) => p - 1);
      setSelectedId(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalMessages) {
      setPage((p) => p + 1);
      setSelectedId(page + 1);
    }
  };

  // Handle tag removal (update inside detailedMsg)
  const handleRemoveTag = async (tagToRemove) => {
    try {
      await axios.put(`/api/v1/tags`, {
        messageId: [selectedId],
        Tags: [tagToRemove],
      });
      setDetailedMsg((prev) => ({
        ...prev,
        Tags: prev.Tags.filter((tag) => tag !== tagToRemove),
      }));
    } catch (err) {
      console.error("Error removing tag:", err);
    }
  };

  if (!detailedMsg)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 text-lg">
        Loading message details...
      </div>
    );

  const formattedDate = detailedMsg?.createdAt
    ? format(new Date(detailedMsg.createdAt), "dd MMM yyyy, hh:mm a")
    : "Unknown date";

  const devicePreviewClass =
    device === "mobile"
      ? "max-w-xs mx-auto"
      : device === "tablet"
      ? "max-w-md mx-auto"
      : "w-full";

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-black"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="flex gap-2">
          <button onClick={handlePrev} disabled={page <= 1}>
            <ChevronLeft />
          </button>
          <span className="text-gray-600 text-sm">
            {page} / {totalMessages}
          </span>
          <button onClick={handleNext} disabled={page >= totalMessages}>
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* Message Info */}
      <div className="flex flex-col gap-3">
        <h1 className="text-xl font-semibold text-gray-800">
          {detailedMsg.subject || "No Subject"}
        </h1>
        <div className="text-sm text-gray-500">
          From: {detailedMsg.email} | {formattedDate}
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {detailedMsg?.Tags?.map((tag, i) => (
            <div
              key={i}
              className="flex items-center gap-1 bg-gray-200 text-sm px-3 py-1 rounded-full"
            >
              {tag}
              <X
                size={14}
                onClick={() => handleRemoveTag(tag)}
                className="cursor-pointer hover:text-red-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Device Preview Controls */}
      <div className="flex gap-3 items-center border-t border-gray-200 pt-4">
        <button
          className={`p-2 rounded ${
            device === "mobile" ? "bg-blue-100 text-blue-600" : ""
          }`}
          onClick={() => setDevice("mobile")}
        >
          <Smartphone size={18} />
        </button>
        <button
          className={`p-2 rounded ${
            device === "tablet" ? "bg-blue-100 text-blue-600" : ""
          }`}
          onClick={() => setDevice("tablet")}
        >
          <Tablet size={18} />
        </button>
        <button
          className={`p-2 rounded ${
            device === "desktop" ? "bg-blue-100 text-blue-600" : ""
          }`}
          onClick={() => setDevice("desktop")}
        >
          <Laptop size={18} />
        </button>
        <button
          className="ml-auto flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
          onClick={() => setShowCode((prev) => !prev)}
        >
          {showCode ? <EyeOff size={16} /> : <Eye size={16} />}
          {showCode ? "Hide Code" : "View Code"}
        </button>
      </div>

      {/* Message Preview or Code */}
      {!showCode ? (
        <div
          className={`border rounded-lg shadow p-6 bg-white ${devicePreviewClass}`}
          dangerouslySetInnerHTML={{ __html: detailedMsg?.markUp?.htmlString }}
        />
      ) : (
        <SyntaxHighlighter
          language="html"
          style={dracula}
          className="rounded-lg p-4"
          wrapLines
        >
          {detailedMsg?.markUp?.htmlString || "No HTML content"}
        </SyntaxHighlighter>
      )}
    </div>
  );
};

export default MessageDetail;

import React, { use, useEffect, useState } from "react";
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
import { vs } from "react-syntax-highlighter/dist/esm/styles/prism";
import Htmlcheck from "./Htmlcheck";

const MessageDetail = (msg) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState([]);
  const [detailedMsg, setDetailedMsg] = useState([]);
  const [activeTab, setActiveTab] = useState("HTML");
  const [selectedId, setSelectedId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [link, setLink] = useState([]);
  const [previewMode, setPreviewMode] = useState("laptop");
  const [isRead, setIsRead] = useState("");
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState("");
  const [tagsFull, setTagsfull] = useState([]);

  console.log("msg", msg);
  console.log("selectedid", selectedId);

  // https://znginx.perisync.work/5pquFobQ/api/v1/messages/${id}
  // https://mailpit.perisync.work/api/v1/message/HKLiqPzb2Nj5p7eP3ZAM8G/link-check

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const res = await axios.get(`/api/v1/messages`);
        setMessage(res.data.messages);
        console.log("messages", res.data.messages);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    fetchMessage();
  }, [id]);

  useEffect(() => {
    const fetchDetailedMessage = async () => {
      try {
        const res = await axios.get(`/api/v1/message/${id}`);
        setDetailedMsg(res.data || "no");
        setSelectedId(id);
        console.log(res.data);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    fetchDetailedMessage();
  }, [id]);

  useEffect(() => {
    const fetchLink = async () => {
      try {
        const res = await axios.get(`/api/v1/message/${id}/link-check`);
        setLink(res.data || "no data");

        console.log("Link", res.data);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    fetchLink();
  }, [id]);

  // https://mailpit.perisync.work/api/v1/messages

  const handleDelete = async (id) => {
    try {
      await axios.delete("/api/v1/messages", {
        IDs: [id],
      });
      let notDeletedMail = message.messages.filter((m) => m.ID === id);
      setMessage((prev) => ({ ...prev, messages: notDeletedMail }));

      console.log("Deleted successfully");
    } catch (err) {
      console.error("Error Deleting:", err);
    }
  };

  const handleToggleRead = async () => {
    try {
      await axios.put("/api/v1/messages", {
        IDs: [selectedId],
        Read: !isRead,
      });
      setIsRead(!isRead);
      console.log("Toggled read state for ID:", selectedId);
    } catch (err) {
      console.error("Error updating message:", err);
    }
  };

  const handleClick = (id) => {
    setSelectedId(id);
    navigate(`/messages/${id}`);
  };

  const handleNxt = () => {
    const nextIndex = (currentIndex + 1) % message.length;
    setCurrentIndex(nextIndex);

    const nextObjectId = message[nextIndex].ID;
    console.log("Next Object ID:", nextObjectId);
    console.log("CI", currentIndex);
    setSelectedId(nextObjectId);
    navigate(`/messages/${nextObjectId}`);
  };

  const handleBack = () => {
    if (currentIndex === 0) return;

    const nextIndex = (currentIndex - 1) % message.length;
    setCurrentIndex(nextIndex);

    const nextObjectId = message[nextIndex].ID;
    console.log("Next Object ID:", nextObjectId);
    console.log("CI", currentIndex);
    setSelectedId(nextObjectId);
    navigate(`/messages/${nextObjectId}`);
  };
  console.log(link);

  const handleDownload = () => {
    const pdfUrl = "Sample.pdf";
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "your file name.eml";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddTag = async (e) => {
    if (e.key === "Enter" && newTag.trim() !== "") {
      const tagValue = newTag.trim();
      try {
        await axios.put(`/api/v1/tags`, {
          IDs: [selectedId],
          Tags: [tagValue],
        });
        setTags((prev) => [...prev, tagValue]);
        setNewTag("");
      } catch (err) {
        console.error("Error adding tag:", err);
      }
    }
  };

  const handleRemoveTag = async (tagToRemove) => {
    try {
      await axios.put(`/api/v1/tags`, {
        IDs: [selectedId],
        Tags: [tagToRemove],
      });

      setDetailedMsg((prev) => {
        const updatedTags = (prev.Tags || []).filter(
          (tag) => tag !== tagToRemove
        );
        return {
          ...prev,
          Tags: updatedTags.length > 0 ? updatedTags : [],
        };
      });
    } catch (err) {
      console.error("Error removing tag:", err);
    }
  };

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await axios.get(`/api/v1/tags`);
        setTagsfull(response.data);
      } catch (err) {
        console.error("Error fetching tags:", err);
      }
    };
    fetchTags();
  }, [id]);
  console.log("tags", tags);
  console.log("fulltags", tagsFull);

  // const [filtered, setFiltered] = useState({})
  // useEffect(() => {
  //   link?.Links.foreach((link, idx) => {
  //     console.log()
  //     // setFiltered(prev=> ({...prev, link['StatusCode']: []}))
  //   })
  // }, [link])

  if (!message) return <div className="p-4">Loading...</div>;

  return (
    <div className="">
      <header className="bg-[#2c3e50] text-white sm:flex items-center px-3 lg:py-1 py-2 sticky z-50 top-0 hidden ">
        <div
          className="relative px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all flex-shrink-0 lg:hidden mr-3"
          onClick={() => navigate("/")}
        >
          <CornerDownLeft size={17} className="absolute  top-3 left-2" />
          <button className=" bg-transparent border-white ml-7 cursor-pointer">
            Back
          </button>
        </div>
        <div
          className="lg:flex items-center w-130 gap-2 hidden"
          onClick={() => navigate("/")}
        >
          <img
            src="https://mailpit.perisync.work/mailpit.svg"
            alt="Mailpit Logo"
            className="w-9 h-12"
          />
          <span className="font-semibold text-xl text-white/80 hidden sm:block hover:text-white cursor-pointer">
            Mailpit
          </span>
        </div>

        <div className="flex justify-between w-full items-center space-x-4">
          <div className="flex gap-3">
            <div
              className="relative px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all flex-shrink-0"
              onClick={handleToggleRead}
            >
              {isRead ? (
                <Eye size={17} className="absolute top-3 left-2" />
              ) : (
                <EyeOff size={17} className="absolute top-3 left-2" />
              )}
              <button className="bg-transparent border-white ml-7 cursor-pointer">
                {isRead ? "Mark unread" : "Mark read"}
              </button>
            </div>

            <div
              className="relative px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all"
              onClick={() => {
                handleDelete(selectedId);
                navigate("/");
              }}
            >
              <Trash size={17} className="absolute top-3 left-2" />
              <button className=" bg-transparent   border-white ml-6 cursor-pointer">
                Delete
              </button>
            </div>
          </div>
          <div className="flex gap-3">
            <div
              className="relative flex px-2 py-2 border rounded-md hover:text-black hover:bg-white cursor-pointer duration-300 transition-all"
              onClick={handleDownload}
            >
              <FileDown size={17} className="absolute top-3 left-2" />
              <button className="cursor-pointer bg-transparent  border-white  ml-6 hover:text-gray-800 transition duration-300">
                Download
              </button>
              <ChevronDown size={18} className="mt-1" />
            </div>

            <div className="flex items-center space-x-1">
              <button
                className="py-3 px-3 border cursor-pointer border-gray-300 hover:bg-white rounded-md hover:text-black"
                onClick={handleBack}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                className="py-3 px-3 border border-gray-300 hover:bg-white rounded-md hover:text-black cursor-pointer"
                onClick={handleNxt}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 "
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <header className="bg-[#2c3e50] text-white items-center px-3 lg:py-1 py-2 sticky z-50 top-0 sm:hidden ">
        <div className="flex justify-between">
          <div className="flex ">
            <div
              className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer mr-6"
              onClick={() => navigate("/")}
            >
              <CornerDownLeft size={17} className="cursor-pointer" />
            </div>

            <div className="flex gap-2">
              <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer">
                <EyeOff size={17} className="cursor-pointer" />
              </div>
              <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer">
                <Trash size={17} className="cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="flex">
            <div className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer mr-6">
              <FileDown size={17} className="cursor-pointer" />
            </div>

            <div className="flex gap-2">
              <div
                className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer "
                onClick={handleBack}
              >
                <ChevronLeft size={17} className="cursor-pointer" />
              </div>
              <div
                className="border px-3 py-3 hover:text-black hover:bg-white rounded-md cursor-pointer"
                onClick={handleNxt}
              >
                <ChevronRight size={17} className="cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex overflow-hidden h-screen">
        <main
          className="px-2 lg:px-3 overflow-y-auto "
          style={{ scrollbarWidth: "none" }}
        >
          <div
            className="border mb-2 mt-2 px-3 rounded-md py-2 border-gray-300 lg:flex justify-between hidden cursor-pointer hover:bg-gray-50"
            onClick={() => navigate("/")}
          >
            <div className="flex gap-3">
              <CornerDownLeft
                size={18}
                className="text-gray-600 flex translate-y-1"
              />
              <button className="text-gray-600 cursor-pointer">
                Return to Home
              </button>
            </div>
            <p className="text-white bg-[#2c3e50] px-2 rounded text-sm flex items-center">
              {message.length}
            </p>
          </div>

          {/* {API 1} */}
          <div
            className="py-1 w-[100%]  border-l border-r border-gray-300 hidden lg:block "
            style={{ scrollbarWidth: "none" }}
          >
            {message.map((msg, index) => (
              <div
                className={`px-3 py-4 border-b  border-gray-300  cursor-pointer ${
                  selectedId === msg.ID
                    ? "bg-[#2c3e50] text-white"
                    : "hover:bg-gray-50"
                }
                `}
                key={index}
                onClick={() => handleClick(msg.ID)}
              >
                <div className={`w-full`}>
                  <div className="flex justify-between">
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? "font-bold text-xs"
                          : "text-gray-400 font-semibold text-xs"
                      }
                    >
                      {msg.From?.Name || "Unknown"}
                    </p>
                    <p
                      className={
                        String(msg.Read) === "false"
                          ? " text-xs"
                          : "text-gray-400 text-xs"
                      }
                    >
                      {new Date(msg.Created).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {msg.To?.map((add, ind) => (
                    <div key={ind}>
                      <p
                        className={
                          String(msg.Read) === "false"
                            ? "text-xs truncate"
                            : "text-gray-500 text-xs truncate"
                        }
                      >
                        To: {add.Address}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  {" "}
                  <p
                    className={`${
                      String(msg.Read) === "false"
                        ? "font-bold text-xs"
                        : "text-gray-500 font-semibold text-xs"
                    } clamp-1`}
                  >
                    {msg.Subject}
                  </p>
                  <label
                    className={` w-[17%] rounded bg-yellow-800 px-2 ${
                      String(msg.Read) === "false"
                        ? "font-bold text-xs"
                        : "text-gray-400 font-semibold text-xs"
                    } clamp-1`}
                  >
                    {msg.Tags[0]}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* main content */}
        <div className="flex  mt-4 lg:w-[89%] w-full  overflow-y-auto">
          <div className="text-sm w-full">
            <div className="flex gap-24">
              <p className="mb-1">From</p>

              <h3 className="mb-1">{detailedMsg.From?.Name || "Unknown"}</h3>
            </div>
            <div className="flex  gap-28">
              <p className="mb-1">To</p>

              {detailedMsg?.To?.map((det, i) => (
                <div key={i}>
                  <h2 className="mb-1">{det?.Address}</h2>
                </div>
              ))}
            </div>
            <div className="flex  gap-13">
              <p className="mb-1">Return-Path</p>

              <p className="mb-1">{detailedMsg.ReturnPath}</p>
            </div>
            <div className="flex  gap-20">
              <p className="mb-1">Subject</p>

              <p className="font-bold text-lg mb-1">{detailedMsg.Subject}</p>
            </div>
            <div className="flex  gap-24">
              <p className="mb-1">Date</p>
              <p className="mb-1 flex">
                {new Date(detailedMsg.Date).toLocaleString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "numeric",
                  minute: "numeric",
                  hour12: true,
                })}
                <div className="ml-4">
                  ({(detailedMsg.Size / 1024).toFixed(1)} KB)
                </div>
              </p>
            </div>

            <div className="flex gap-3 items-center mb-2">
              <p className="">Tags:</p>
              <div className="flex flex-wrap gap-2 ml-18 items-center">
                <div className="flex items-center bg-gray-700 text-white px-2 rounded-full text-sm">
                  <p>{detailedMsg.Tags}</p>
                  <X
                    size={14}
                    className="ml-1 cursor-pointer"
                    onClick={() => handleRemoveTag()}
                  />
                </div>

                {/* Tag Input */}
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="Add tag..."
                  className=" rounded-md px-2 py-1 text-sm focus:outline-none"
                />
              </div>
            </div>

            {/* {HTML tabs} */}

            <div className="mt-4 mr-4">
              {/* Tabs */}
              <div className="flex border-b border-gray-300  relative ">
                {["HTML", "HTML Source", "Text", "Headers", "Raw"].map(
                  (tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-2 md:px-4 text-md px-2 -mb-[1px] font-medium text-md border rounded-t-md transition-all cursor-pointer duration-200 ${
                        activeTab === tab
                          ? "border-gray-300 border-b text-black font-semibold"
                          : "border-transparent text-gray-500 hover:text-black hover:border-gray-300"
                      } ${tab === "HTML Source" ? "hidden sm:block" : "block"}`}
                    >
                      {tab}
                    </button>
                  )
                )}

                {/*  small screens */}
                <div className="block sm:hidden ml-2">
                  <select
                    value={
                      activeTab === "HTML Check" || activeTab === "Link Check"
                        ? activeTab
                        : ""
                    }
                    onChange={(e) => setActiveTab(e.target.value)}
                    className="py-3 px-2 border-gray-300 rounded-md text-gray-700 text-md focus:outline-none cursor-pointer"
                  >
                    <option value="HTML Check">HTML Check</option>
                    <option value="Link Check">Link Check</option>
                  </select>
                </div>

                {/*  Normal one */}
                <div className="hidden sm:flex">
                  {["HTML Check", "Link Check"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-2 px-4 -mb-[1px] font-medium text-md border rounded-t-md transition-all cursor-pointer duration-200 ${
                        activeTab === tab
                          ? "border-gray-300 border-b text-black font-semibold"
                          : "border-transparent text-gray-500 hover:text-black hover:border-gray-300"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="absolute right-0 top-2 lg:flex gap-5 hidden">
                  <div
                    className={`text-gray-500 cursor-pointer ${
                      previewMode === "mobile"
                        ? "border rounded-sm px-1 py-1 -translate-y-1.5"
                        : ""
                    }`}
                  >
                    <Smartphone
                      className={`text-gray-500 cursor-pointer ${
                        previewMode === "mobile" ? "" : ""
                      }`}
                      size={18}
                      onClick={() => setPreviewMode("mobile")}
                    />
                  </div>
                  <div
                    className={`text-gray-500 cursor-pointer ${
                      previewMode === "tablet"
                        ? "border rounded-sm px-1 py-1 -translate-y-1.5"
                        : ""
                    }`}
                  >
                    <Tablet
                      className="text-gray-500 cursor-pointer"
                      size={18}
                      onClick={() => setPreviewMode("tablet")}
                    />
                  </div>
                  <div
                    className={`text-gray-500 cursor-pointer -translate-y-0.5  ${
                      previewMode === "laptop"
                        ? "border rounded-sm px-1 py-1 -translate-y-1.5"
                        : ""
                    }`}
                  >
                    <Laptop
                      className="text-gray-500 cursor-pointer"
                      size={22}
                      onClick={() => setPreviewMode("laptop")}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-white  rounded-md flex  duration-200 transition-all ">
                {activeTab === "HTML" && (
                  <div className="w-150 mx-auto">
                    {/* <iframe
                      title="HTML Preview"
                      className="w-full h-64"
                      srcDoc={getUpdatedHTMLContent(
                        detailedMsg.Text,
                        customCSS
                      )}
                      sandbox=""
                    /> */}

                    <div className="w-[120%] h-175 flex justify-center overflow-hidden">
                      <div
                        className={`bg-white px-8 transition-all duration-500  ${
                          previewMode === "mobile"
                            ? "w-[360px] rounded-4xl border-t-50 overflow-y-auto border-b-75 border-10 " // mobile width
                            : previewMode === "tablet"
                            ? "w-[760px] rounded-4xl border-t-50 overflow-y-auto border-b-70 border-10" // tablet width
                            : "w-full" // laptop width
                        }
                      `}
                        dangerouslySetInnerHTML={{ __html: detailedMsg.HTML }}
                      />
                      <div className=""></div>
                    </div>
                  </div>
                )}

                {activeTab === "HTML Source" && (
                  <div className="w-190">
                    <h2 className="text-xl font-semibold mb-2">HTML Source</h2>
                    <pre className="rounded  text-sm overflow-x-auto whitespace-pre-wrap language-html">
                      <SyntaxHighlighter
                        language="html"
                        style={vs}
                        customStyle={{
                          backgroundColor: "#ffffff",
                          borderRadius: "0.5rem",
                          border: 0,
                          fontSize: "0.8rem",
                          overflowX: "auto",
                        }}
                        wrapLongLines
                      >
                        {detailedMsg.HTML}
                      </SyntaxHighlighter>
                    </pre>
                  </div>
                )}

                {activeTab === "Text" && (
                  <div className="w-190">
                    <h2 className="text-xl font-semibold mb-2">Text Content</h2>
                    <pre className="rounded text-sm overflow-x-auto whitespace-pre-wrap">
                      {detailedMsg.Text}
                    </pre>
                  </div>
                )}

                {activeTab === "Headers" && (
                  <div className="w-full">
                    <h2 className="text-xl font-semibold mb-2">
                      Email Headers
                    </h2>
                    <pre className="rounded text-sm overflow-x-auto ">
                      <table className="w-full hidden sm:block">
                        <tr className="border-b w-full border-gray-300">
                          <td className="pr-40 h-15  font-bold">
                            Content-Type
                          </td>
                          <td className="text-gray-500 w-full ">
                            text/html; charset="utf-8"
                          </td>
                        </tr>

                        <tr className="border-b border-gray-300">
                          <td className="w-70 h-15 font-bold">From</td>
                          <td className="text-gray-500">
                            {detailedMsg.From.Name}
                          </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                          <td className="w-70 h-15 font-bold">Message-Id</td>
                          <td className="text-gray-500">
                            {detailedMsg.MessageID}
                          </td>
                        </tr>
                        <tr className="border-b  border-gray-300">
                          <td className="w-70 h-15 font-bold">Mime-Version</td>
                          <td className="text-gray-500">
                            {detailedMsg.Version || "1.0"}
                          </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                          <td className="w-70 h-15 font-bold">Received</td>
                          <td className="text-gray-500">
                            {detailedMsg.To.map((det, i) => (
                              <div>
                                <p>{det.Address}</p>
                                <p className="mb-1">
                                  {new Date(
                                    detailedMsg.Date
                                  ).toLocaleDateString("en-US", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  })}
                                </p>
                              </div>
                            ))}
                          </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                          <td className="w-70 h-15 font-bold">Return-Path</td>
                          <td className="text-gray-500">
                            {detailedMsg.ReturnPath}
                          </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                          <td className="w-70 h-15 font-bold">Subject</td>
                          <td className="text-gray-500">
                            {detailedMsg.Subject}
                          </td>
                        </tr>
                        <tr className="border-b border-gray-300">
                          <td className="w-70 h-15 font-bold">To</td>
                          <td className="text-gray-500">
                            {detailedMsg.To.map((det, i) => (
                              <div>
                                <p>{det.Address}</p>
                              </div>
                            ))}
                          </td>
                        </tr>
                      </table>

                      <div>
                        <div className="w-full sm:hidden block">
                          <div className="border-b w-full border-gray-300">
                            <p className="w-70 h-10 mt-4  font-bold">
                              Content-Type
                            </p>
                            <p className="text-gray-500 ">
                              text/html; charset="utf-8"
                            </p>
                          </div>

                          <div className="border-b border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">From</p>
                            <p className="text-gray-500">
                              {detailedMsg.From.Name}
                            </p>
                          </div>
                          <div className="border-b border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">
                              Message-Id
                            </p>
                            <p className="text-gray-500">
                              {detailedMsg.MessageID}
                            </p>
                          </div>
                          <div className="border-b  border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">
                              Mime-Version
                            </p>
                            <p className="text-gray-500">
                              {detailedMsg.Version || "1.0"}
                            </p>
                          </div>
                          <div className="border-b border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">Received</p>
                            <p className="text-gray-500">
                              {detailedMsg.To.map((det, i) => (
                                <div>
                                  <p>{det.Address}</p>
                                  <p className="mb-1">
                                    {new Date(
                                      detailedMsg.Date
                                    ).toLocaleDateString("en-US", {
                                      weekday: "long",
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    })}
                                  </p>
                                </div>
                              ))}
                            </p>
                          </div>
                          <div className="border-b border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">
                              Return-Path
                            </p>
                            <p className="text-gray-500">
                              {detailedMsg.ReturnPath}
                            </p>
                          </div>
                          <div className="border-b border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">Subject</p>
                            <p className="text-gray-500">
                              {detailedMsg.Subject}
                            </p>
                          </div>
                          <div className="border-b border-gray-300">
                            <p className="w-70 h-10 mt-4 font-bold">To</p>
                            <p className="text-gray-500">
                              {detailedMsg.To.map((det, i) => (
                                <div>
                                  <p>{det.Address}</p>
                                </div>
                              ))}
                            </p>
                          </div>
                        </div>
                      </div>
                    </pre>
                  </div>
                )}

                {activeTab === "Raw" && (
                  <div>
                    <h2 className="text-xl font-semibold mb-2">Raw JSON</h2>
                    <pre className=" rounded text-sm overflow-x-auto whitespace-pre-wrap">
                      {JSON.stringify(detailedMsg, null, 1)}
                    </pre>
                  </div>
                )}

                {activeTab === "Link Check" && (
                  <div className="w-full">
                    <h2 className="text-xl font-semibold mb-2">
                      Scanned {link.Links.length} links
                    </h2>
                    <div className="w-full">
                      {link.Links.map((link, index) => (
                        <div
                          key={index}
                          className="border border-gray-300 my-2 rounded w-full "
                        >
                          <div>
                            <div className="flex gap-4 px-3 py-2 bg-gray-200">
                              <div className="text-2xl text-red-500">
                                Status {link.StatusCode}
                              </div>
                              <div className="text-2xl">
                                ({link.Status || "No message"})
                              </div>
                            </div>
                            <div className="px-3 text-gray-700 py-2 text-lg">
                              <div>
                                {/* {link} */}
                                {/* {link.filter((item) => {
                                      console.log("link",link)
                                      return (
                                        item.StatusCode === 200 ||
                                        item.StatusCode === "200"
                                      );
                                    })} */}
                                {/* // .map((item, index) => {
                                    //   return (
                                    //     <div key={index}>
                                    //       <div>{item.URL}</div>
                                    //     </div>
                                    //   );
                                    // })} */}
                              </div>

                              {link.URL}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "HTML Check" && (
                  <div className="w-full ">
                    <Htmlcheck selectedId={selectedId} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageDetail;

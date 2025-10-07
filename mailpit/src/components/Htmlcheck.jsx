import React, { useEffect, useState } from "react";
import axios from "axios";
import Chart from "react-apexcharts";
import MultiProgress from "react-multi-progress";
import { SquareArrowOutUpRight, Info } from "lucide-react";
import HelpBtn from "./HelpBtn";

const Htmlcheck = ({ selectedId }) => {
  const [htmlcheck, setHtmlCheck] = useState({});
  const [openIndex, setOpenIndex] = useState(null);
  const [helpModel, setHelpModel] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [platforms, setPlatforms] = useState([]);

  const openModel = () => {
    setHelpModel(!helpModel);
  };

  useEffect(() => {
    const fetchHtml = async () => {
      try {
        const res = await axios.get(`/api/v1/message/${selectedId}/html-check`);
        setHtmlCheck(res.data);
      } catch (err) {
        console.error("Error fetching message:", err);
      }
    };

    if (selectedId) {
      fetchHtml();
    }
  }, [selectedId]);

  const supportCount = htmlcheck.Total?.Supported || 0;
  const partialCount = htmlcheck.Total?.Partial || 0;
  const unSupportedCount = htmlcheck.Total?.Unsupported || 0;

  const series = [supportCount, partialCount, unSupportedCount];
  const totalCount = series.reduce((acc, val) => acc + val, 0);

  const options = {
    chart: { type: "donut" },
    title: { text: "HTML Check Summary" },
    labels: ["Supported", "Partially supported", "Not Supported"],
    series: series,
    plotOptions: {
      pie: {
        donut: {
          size: "80%",
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: "16px",
              fontWeight: 600,
              offsetY: -10,
            },
            value: {
              show: true,
              fontSize: "25px",
              fontWeight: 400,
              offsetY: 10,
            },
            total: {
              show: true,
              label: "Support",
              fontSize: "15px",
              fontWeight: 600,
              formatter: function () {
                const supported = series[0];
                const percent =
                  totalCount === 0
                    ? 0
                    : ((supported / totalCount) * 100).toFixed(1);
                return `${percent}%`;
              },
            },
          },
        },
      },
    },
    responsive: [
      {
        breakpoint: 1000,
        options: {
          chart: { width: 500 },
          legend: { position: "bottom" },
        },
      },
    ],
  };

  console.log("openind", openIndex);

  const toggleAccordion = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handlePlatformToggle = (platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  useEffect(() => {
    if (Array.isArray(htmlcheck?.Warnings)) {
      const extractedPlatforms = htmlcheck.Warnings.flatMap((item) =>
        Array.isArray(item.Results)
          ? item.Results.map((result) => result.Platform)
          : []
      );
      setPlatforms(extractedPlatforms);
    }
  }, [htmlcheck]);

  console.log("selectedplat", selectedPlatforms);
  console.log("resultplatforms", platforms);
  return (
    <div>
      <div className="lg:flex justify-around">
        <div>
          <div className="flex justify-center">
            <Chart options={options} series={series} type="donut" width="400" />
          </div>
          <div className="text-md text-gray-600 mx-13 text-center">
            Calculated from {htmlcheck?.Total?.Tests} tests
          </div>
          <div className="text-center">
            <div className="relative">
              <button
                className="border cursor-pointer mx-auto px-3 flex gap-2 py-1 rounded-sm mt-3 text-lg text-gray-600 hover:bg-gray-800 hover:text-white"
                onClick={() => openModel()}
              >
                {" "}
                <Info />
                Help
              </button>
            </div>
            <div>
              {helpModel && (
                <div>
                  <HelpBtn helpModel={helpModel} setHelpModel={setHelpModel} />{" "}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-xl font-semibold mt-5">Tested Platform</h1>
          <div className="mt-3">
            {htmlcheck?.Platforms ? (
              Object.entries(htmlcheck?.Platforms).map(([platform]) => (
                <div key={platform} className="text-lg">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.includes(platform)}
                      onChange={() => handlePlatformToggle(platform)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 mr-3 bg-gray-300 rounded-full peer-checked:bg-black relative transition-colors">
                      <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                    </div>
                  </label>
                  {platform}
                </div>
              ))
            ) : (
              <p>No platforms available</p>
            )}
            {/* {Array.isArray(htmlcheck?.Warnings) &&
              htmlcheck.Warnings.map((item, ind) => (
                <div key={ind}>
                  {Array.isArray(item.Results) &&
                    item.Results.map((result, idx) => (
                      <div key={idx} className="flex items-center gap-2 w-64">
                        <span>{result.Platform}</span>
                      </div>
                    ))}
                </div>
              ))} */}
          </div>
        </div>
      </div>

      <div className="mt-12">
        {htmlcheck.Warnings?.length > 0 ? (
          <div>
            <h2 className="text-xl font-semibold">
              {htmlcheck.Warnings.length} Warnings from{" "}
              {htmlcheck?.Total?.Nodes} HTML nodes
            </h2>
            <div className="mt-3 border border-gray-300 rounded-md w-full">
              {htmlcheck.Warnings.map((item, index) => (
                <div key={index} className="border-b border-gray-300">
                  {/* Accordion Header */}
                  <div
                    className="md:flex justify-between items-center cursor-pointer hover:bg-gray-100 px-3 py-4"
                    onClick={() => toggleAccordion(index)}
                  >
                    <div className="flex items-center">
                      <span className="font-medium">{item.Title}</span>
                      <span className="ml-3 text-white bg-[#2c3e50] px-2 py-0.5 rounded-sm text-sm">
                        {item.Category}
                      </span>
                      <span className="ml-3 bg-gray-100 px-2 py-0.5 rounded-sm text-xs font-semibold">
                        x{item.Score.Found}
                      </span>
                    </div>
                    <div className="md:w-[60%] mt-2 md:mt-0 items-center flex px-3">
                      <MultiProgress
                        elements={[
                          {
                            value: item.Score["Supported"],
                            color: "green",
                            label: `${item.Score["Supported"]}`,
                          },
                          {
                            value: item.Score["Partial"],
                            color: "yellow",
                            label: `${item.Score["Partial"]}`,
                          },
                          {
                            value: item.Score["Unsupported"],
                            color: "red",
                            label: `${item.Score["Unsupported"]}`,
                          },
                        ]}
                      />
                    </div>
                  </div>

                  {/* Accordion like Content */}
                  {openIndex === index && (
                    <div className="px-6 py-4 text-gray-700">
                      <p
                        className="text-md leading-relaxed"
                        dangerouslySetInnerHTML={{
                          __html:
                            item.Description || "No description provided.",
                        }}
                      />
                      <div>
                        <p className="text-lg font-semibold">
                          Client with partial or no support:
                        </p>
                        <p>
                          {" "}
                          <p className="pl-5 mt-2">
                            <div className="flex flex-wrap gap-x-8 gap-y-2">
                              {Array.isArray(item.Results) &&
                                item.Results.map((result, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center gap-2 w-64"
                                  >
                                    <span
                                      className={`w-3 h-3 rounded-full ${
                                        result.Support === "yes"
                                          ? "bg-red-600"
                                          : "bg-yellow-500"
                                      }`}
                                    ></span>
                                    <span>{result.Name}</span>
                                  </div>
                                ))}
                            </div>
                          </p>
                        </p>
                        <p className="font-semibold text-lg">Notes:</p>
                        <p>
                          <p className="list-disc pl-5">
                            {item.NotesByNumber &&
                              Object.entries(item.NotesByNumber).map(
                                ([key, note]) => (
                                  <p key={key}>
                                    {key}. {note}
                                  </p>
                                )
                              )}
                          </p>
                        </p>
                        <label className="mt-3 flex gap-1 hover:underline hover:text-blue-500">
                          <a
                            href="https://www.caniemail.com/features/css-margin/"
                            className=""
                          >
                            Online reference
                          </a>
                          <div>
                            {" "}
                            <SquareArrowOutUpRight size={16} />
                          </div>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>No warnings found.</p>
        )}
      </div>
    </div>
  );
};

export default Htmlcheck;

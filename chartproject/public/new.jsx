import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  MoveRight,
  CircleCheck,
  CircleAlert,
  Pause,
  OctagonAlert,
  AlarmClockMinus,
  CircleX,
} from "lucide-react";

const App = () => {
  const [data, setData] = useState({});
  const [screenSize, setScreenSize] = useState("large"); // small | medium | large

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth;
      if (width < 768) setScreenSize("small");
      else if (width < 1024) setScreenSize("medium");
      else setScreenSize("large");
    };

    updateScreenSize();
    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  const getVisibleEvents = (events) => {
    if (screenSize === "small") return events.slice(-30);
    if (screenSize === "medium") return events.slice(-60);
    return events;
  };

  const events = data?.section?.[0]?.monitors?.[0]?.graph?.eventsGraph || [];
  const visibleEvents = getVisibleEvents(events);

  const events1 = data?.section?.[0]?.monitors?.[1]?.graph?.eventsGraph || [];
  const visibleEvents1 = getVisibleEvents(events1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://mock.zunoy.com/rs1Q0c5O/chart", {
          headers: { "Content-Type": "application/json" },
        });
        setData(res.data || []);
      } catch (error) {
        console.log("Data Fetching error:", error.message);
      }
    };
    fetchData();
  }, []);

  const status = [
    {
      name: "Operational",
      icon: (
        <CircleCheck
          size={18}
          className="bg-green-500 text-white rounded-full"
        />
      ),
    },
    {
      name: "Partial degradation",
      icon: (
        <CircleAlert
          size={18}
          className="bg-blue-500 text-white rounded-full"
        />
      ),
    },
    {
      name: "Severe degradation",
      icon: (
        <CircleX size={18} className="bg-red-500 text-white rounded-full" />
      ),
    },
    {
      name: "Paused",
      icon: (
        <Pause size={18} className="bg-orange-500 text-white rounded-full" />
      ),
    },
    {
      name: "Under Maintenance",
      icon: (
        <OctagonAlert
          size={18}
          className="bg-yellow-500 text-white rounded-full"
        />
      ),
    },
    {
      name: "No data available",
      icon: (
        <AlarmClockMinus
          size={18}
          className="bg-gray-500 text-white rounded-full"
        />
      ),
    },
  ];

  const renderUptimePills = (events) => (
    <div className="overflow-x-auto w-full">
      <div className="flex gap-[2px] sm:gap-[3px] md:gap-[4px] lg:gap-[5.5px] py-2">
        {events.map((event, index) => {
          let color = "bg-gray-300";
          if (event.state === "up") color = "bg-green-500";
          if (event.state === "no_data") color = "bg-gray-200";
          if (event.state === "paused") color = "bg-orange-500";
          if (event.state === "started") color = "bg-gray-500";
          if (event.state === "Under Maintenance") color = "bg-yellow-500";

          return (
            <div key={index} className="relative group">
              <div
                className={`min-w-[5px] sm:min-w-[6px] md:min-w-[7px] lg:min-w-[8px] h-6 rounded ${color}`}
              />
              <div className="absolute bottom-full mb-1 px-2 py-1 text-xs bg-black text-white rounded hidden group-hover:block z-10 w-28 text-center">
                <div>Uptime: {event.percentage}%</div>
                <div>
                  {new Date(event.start).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-3 py-3 mx-auto max-w-7xl px-3">
      {/* Header */}
      <div className="text-2xl font-bold">{data.externalName}</div>
      <div className="font-semibold flex items-center gap-2">
        <img
          src="https://omgsymbol.com/download/check-mark/green/06/original/logo.jpg"
          className="w-6"
          alt="status"
        />
        <div>{data.pageStatus}</div>
      </div>

      <div className="text-gray-500 text-center">
        Last updated on{" "}
        {new Date(data.updatedAt).toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "numeric",
        })}{" "}
        | Next Update in 19 secs
      </div>

      {/* Active Section */}
      <div className="w-full border rounded-lg border-gray-300">
        <div className="px-6 border-b py-4 border-gray-300 font-semibold">
          Active
        </div>

        {/* Monitor 1 */}
        <div className="text-sm sm:flex justify-between px-6 py-2 mt-5">
          <div className="flex gap-2 justify-center items-center">
            <div className="text-gray-500">Google DNS</div>
            <MoveRight size={18} className="text-gray-500" />
            <div>|</div>
            <div className="text-green-500 font-semibold">
              {data?.section?.[0]?.monitors?.[0]?.graph?.averageUptime} %
            </div>
          </div>
          <div className="text-green-400 flex items-center gap-1 mt-2 sm:mt-0 justify-center font-semibold">
            <img
              src="https://omgsymbol.com/download/check-mark/green/06/original/logo.jpg"
              className="w-6 -translate-y-0.5"
              alt="operational"
            />
            <span>Operational</span>
          </div>
        </div>

        {/* Chart 1 */}
        <div className="px-6 w-full">{renderUptimePills(visibleEvents)}</div>

        <div className="flex justify-between border-b border-gray-300 px-6 py-4 text-gray-500">
          <div>
            {screenSize === "small"
              ? "Last 30 Days"
              : screenSize === "medium"
              ? "Last 60 Days"
              : "Last 90 Days"}
          </div>
          <div>Today</div>
        </div>

        {/* Monitor 2 */}
        <div className="text-sm sm:flex justify-between px-6 py-2 mt-5">
          <div className="flex gap-2 justify-center items-center">
            <div className="text-gray-500">gemini.google.com</div>
            <MoveRight size={18} className="text-gray-500" />
            <div>|</div>
            <div className="text-green-500 font-semibold">
              {data?.section?.[0]?.monitors?.[1]?.graph?.averageUptime} %
            </div>
          </div>
          <div className="text-green-400 flex items-center gap-1 mt-2 sm:mt-0 justify-center font-semibold">
            <img
              src="https://omgsymbol.com/download/check-mark/green/06/original/logo.jpg"
              className="w-6 -translate-y-0.5"
              alt="operational"
            />
            <span>Operational</span>
          </div>
        </div>

        {/* Chart 2 */}
        <div className="px-6 w-full">{renderUptimePills(visibleEvents1)}</div>

        <div className="flex justify-between px-6 mb-4 text-gray-500">
          <div>
            {screenSize === "small"
              ? "Last 30 Days"
              : screenSize === "medium"
              ? "Last 60 Days"
              : "Last 90 Days"}
          </div>
          <div>Today</div>
        </div>
      </div>

      {/* Status Legend */}
      <div className="flex justify-start flex-wrap gap-5 py-8">
        {status.map((state, i) => (
          <div key={i} className="flex items-center gap-2">
            {state.icon}
            {state.name}
          </div>
        ))}
      </div>

      {/* Overall Uptime */}
      <div className="border w-full border-gray-300 rounded-lg">
        <div className="text-2xl font-bold border-b border-gray-300 py-5 px-6">
          Overall Uptime
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center px-6 py-6 gap-y-6">
          <div className="font-semibold border-b sm:border-0 lg:border-r border-gray-300 pb-4 lg:pb-0">
            {data?.uptime?.day} %
            <div className="text-gray-500">Last 24 hours</div>
          </div>
          <div className="font-semibold border-b sm:border-0 lg:border-r border-gray-300 pb-4 lg:pb-0">
            {data?.uptime?.week} %
            <div className="text-gray-500">Last 7 days</div>
          </div>
          <div className="font-semibold border-b sm:border-0 lg:border-r border-gray-300 pb-4 lg:pb-0">
            {data?.uptime?.month} %
            <div className="text-gray-500">Last 30 days</div>
          </div>
          <div className="font-semibold">
            {data?.uptime?.threeMonth} %
            <div className="text-gray-500">Last 90 days</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

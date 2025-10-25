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
  const [nextState, setNextState] = useState(60);

  useEffect(() => {
    let ticking;
    let fetch;

    const handleFetch = async () => {
      try {
        const res = await axios.get(
          "https://dev-api.zunoy.com/b3N6OTS4/chartprojects",
          {
            headers: { "Content-Type": "application/json" },
          }
        );
        setData(res.data);
        setNextState(60);
      } catch (error) {
        console.log("Data Fetching error", error.message);
      }
    };

    handleFetch();

    // ticking = setInterval(() => {
    //   setNextState((prev) => (prev > 0 ? prev - 1 : 0));
    // }, 1000);

    // fetch = setInterval(() => {
    //   handleFetch();
    // }, 60000);

    return () => {
      clearInterval(ticking);
      clearInterval(fetch);
    };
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
          className="bg-amber-500 text-white rounded-full"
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
      icon: <Pause size={18} className="bg-gray-500 text-white rounded-full" />,
    },
    {
      name: "Under Maintenance",
      icon: (
        <OctagonAlert
          size={18}
          className="bg-blue-500 text-white rounded-full"
        />
      ),
    },
    {
      name: "No data available",
      icon: (
        <AlarmClockMinus
          size={18}
          className="bg-gray-200 text-white rounded-full"
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col items-center gap-3 py-3 h-screen mx-auto max-w-7xl px-3 min-w-sm">
      {/* Header */}
      <div className="text-2xl font-bold">{data.externalName}</div>
      <div className="font-semibold flex items-center">
        <img
          src="https://omgsymbol.com/download/check-mark/green/06/original/logo.jpg"
          className="w-8 translate-y-1"
          alt="status"
        />
        <div className="translate-y-1">{data.pageStatus}</div>
      </div>
      <div className="text-gray-500 mx-[5%] text-center">
        Last updated on{" "}
        {new Date(data.updatedAt).toLocaleString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "numeric",
        })}{" "}
        | Next Update in {nextState} secs
      </div>

      {data?.section?.map((sec, Ind) => (
        <div
          key={Ind}
          className="mx-auto max-w-7xl border w-full rounded-lg border-gray-300 mt-4"
        >
          <div className="px-6 border-b py-4 border-gray-300 text-lg font-semibold">
            {sec.name}
          </div>

          {sec?.monitors?.map((monitor, i) => {
            return (
              <div key={i}>
                <div className="text-sm flex justify-between px-6 py-2 mt-5">
                  <div className="flex gap-2 justify-center items-center">
                    <div className="text-gray-500">{monitor.name}</div>
                    <MoveRight size={18} className="text-gray-500" />
                    <div>|</div>
                    <div className="text-green-500 font-semibold">
                      {monitor.graph?.averageUptime}%
                    </div>
                  </div>
                  <div className="text-green-400 flex font-semibold items-center">
                    <img
                      src="https://omgsymbol.com/download/check-mark/green/06/original/logo.jpg"
                      className="w-8"
                      alt="up"
                    />
                    <span>Up</span>
                  </div>
                </div>

                {/* Chart */}
                <div className="px-6 w-full">
                  <div className="flex w-full mb-6 overflow-visible">
                    <div className="flex gap-1 w-full md:hidden">
                      {monitor?.graph?.eventsGraph
                        .slice(-30)
                        .map((event, i) => {
                          let color = "bg-gray-300";
                          if (event.state === "up") color = "bg-green-500";
                          if (event.state === "no_data") color = "bg-gray-200";
                          if (event.state === "paused") color = "bg-gray-500";
                          if (event.state === "started") color = "bg-gray-500";
                          if (event.state === "Under Maintenance")
                            color = "bg-blue-500";

                          const isHiddenSmall =
                            i < monitor?.graph?.eventsGraph.length - 30;
                          const isHiddenMedium =
                            i < monitor?.graph?.eventsGraph.length - 60;
                          const isHiddenLg =
                            i < monitor?.graph?.eventsGraph.length - 90;

                          console.log(
                            isHiddenLg,
                            isHiddenMedium,
                            isHiddenSmall
                          );

                          return (
                            <div key={i} className={`relative flex-1 group `}>
                              {" "}
                              <div
                                className={`h-6 w-full rounded-[2px] ${color}`}
                              />
                              <div className="absolute bottom-8 -translate-x-0.5 px-2 py-1 text-xs bg-black text-white rounded hidden group-hover:block z-10 w-28 text-center">
                                <div>
                                  {event.state === "paused"
                                    ? "Paused"
                                    : event.state === "Under Maintenance"
                                    ? "Under Maintenance"
                                    : event.state === "no_data"
                                    ? "No Data"
                                    : `Uptime: ${event.percentage}%`}
                                </div>

                                <div>
                                  {event.start &&
                                    new Date(event.start).toLocaleDateString(
                                      "en-US",
                                      {
                                        month: "short",
                                        day: "numeric",
                                      }
                                    )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    <div className="md:flex gap-1 w-full hidden lg:hidden">
                      {monitor?.graph?.eventsGraph
                        .slice(-60)
                        .map((event, i) => {
                          let color = "bg-gray-300";
                          if (event.state === "up") color = "bg-green-500";
                          if (event.state === "no_data") color = "bg-gray-200";
                          if (event.state === "paused") color = "bg-gray-500";
                          if (event.state === "started") color = "bg-gray-500";
                          if (event.state === "Under Maintenance")
                            color = "bg-blue-500";

                          return (
                            <div key={i} className={`relative flex-1 group `}>
                              {" "}
                              <div
                                className={`h-6 w-full rounded-[2px] ${color}`}
                              />
                              <div className="absolute bottom-8 -translate-x-0.5 px-2 py-1 text-xs bg-black text-white rounded hidden group-hover:block z-10 w-28 text-center">
                                <div>
                                  {event.state === "paused"
                                    ? "Paused"
                                    : event.state === "Under Maintenance"
                                    ? "Under Maintenance"
                                    : event.state === "no_data"
                                    ? "No Data"
                                    : `Uptime: ${event.percentage}%`}
                                </div>

                                <div>
                                  {event.start &&
                                    new Date(event.start).toLocaleDateString(
                                      "en-US",
                                      {
                                        month: "short",
                                        day: "numeric",
                                      }
                                    )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    <div className=" gap-1 w-full hidden lg:flex">
                      {monitor?.graph?.eventsGraph
                        .slice(-90)
                        .map((event, i) => {
                          let color = "bg-gray-300";
                          if (event.state === "up") color = "bg-green-500";
                          if (event.state === "no_data") color = "bg-gray-200";
                          if (event.state === "paused") color = "bg-gray-500";
                          if (event.state === "started") color = "bg-gray-500";
                          if (event.state === "Under Maintenance")
                            color = "bg-blue-500";

                          return (
                            <div key={i} className={`relative flex-1 group `}>
                              {" "}
                              <div
                                className={`h-6 w-full rounded-[2px] ${color}`}
                              />
                              <div className="absolute bottom-8 -translate-x-0.5 px-2 py-1 text-xs bg-black text-white rounded hidden group-hover:block z-10 w-28 text-center">
                                <div>
                                  {event.state === "paused"
                                    ? "Paused"
                                    : event.state === "Under Maintenance"
                                    ? "Under Maintenance"
                                    : event.state === "no_data"
                                    ? "No Data"
                                    : `Uptime: ${event.percentage}%`}
                                </div>

                                <div>
                                  {event.start &&
                                    new Date(event.start).toLocaleDateString(
                                      "en-US",
                                      {
                                        month: "short",
                                        day: "numeric",
                                      }
                                    )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between border-b border-gray-200 rounded-lg px-6 py-4">
                  <div className="text-gray-500">
                    <span className="block sm:hidden">Last 30 Days</span>
                    <span className="hidden sm:block md:hidden">
                      Last 60 Days
                    </span>
                    <span className="hidden md:block">Last 90 Days</span>
                  </div>
                  <div className="text-gray-500">Today</div>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div className="flex justify-start flex-wrap shrink-0 gap-5 py-8">
        {status.map((state, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="translate-y-0.5">{state.icon}</div>
            {state.name}
          </div>
        ))}
      </div>

      <div className="border w-full border-gray-300 rounded-lg">
        <div className="text-xl font-bold border-b border-gray-300 py-5 px-6">
          Overall Uptime
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 text-center px-6 py-6">
          <div className="mb-4 border-r border-gray-300">
            <div className="font-semibold">{data?.uptime?.day}%</div>
            <div className="text-gray-500">Last 24 hours</div>
          </div>
          <div className="mb-4 lg:border-r border-gray-300">
            <div className="font-semibold">{data?.uptime?.month}%</div>
            <div className="text-gray-500">Last 7 days</div>
          </div>
          <div className="mb-4 border-r border-gray-300">
            <div className="font-semibold">{data?.uptime?.week}%</div>
            <div className="text-gray-500">Last 30 days</div>
          </div>
          <div className="mb-4">
            <div className="font-semibold">{data?.uptime?.threeMonth}%</div>
            <div className="text-gray-500">Last 90 days</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

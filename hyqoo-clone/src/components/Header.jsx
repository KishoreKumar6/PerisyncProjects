import React, { useState } from "react";
import { Link } from "react-router-dom";
import ResourceImage1 from "../assets/ResourceImage1.png";
import { Menu, X, ChevronsRight } from "lucide-react";

const Header = () => {
  const [activeLink, setActiveLink] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headers = [
    { name: "Why Hyqoo", path: "/why-hyqoo" },
    { name: "Find Jobs", path: "/find-jobs" },
    { name: "About Us", path: "/about-us" },
    { name: "Community", path: "/community" },
    { name: "Resources", path: "/resources" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90">
      <div className="mx-auto max-w-[93%] relative">
        <div className="flex justify-between py-4 sticky top-0 z-50 ">
          <div className="flex items-center">
            <div className="flex w-full gap-10">
              <Link to="/" className="text-4xl font-medium pb-3">
                Hyqoo
              </Link>

              <div className="lg:hidden absolute right-2">
                <button onClick={() => setMobileOpen(!mobileOpen)}>
                  {mobileOpen ? (
                    <X size={28} className="cursor-pointer" />
                  ) : (
                    <Menu size={28} className="cursor-pointer" />
                  )}
                </button>
              </div>

              {mobileOpen && (
                <div className="lg:hidden absolute top-[80px] left-0 w-full bg-white shadow-md rounded-lg p-6 space-y-4 z-50">
                  {headers.map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      onClick={() => {
                        setActiveLink(item.name);
                        setMobileOpen(false);
                      }}
                      className={`block cursor-pointer text-md ${
                        activeLink === item.name
                          ? "text-orange-600 font-bold"
                          : "text-gray-600"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <hr />
                  <p className="text-sm font-semibold cursor-pointer">
                    HIRE TALENT
                  </p>
                  <p className="text-sm font-semibold cursor-pointer">
                    APPLY FOR JOBS
                  </p>
                </div>
              )}

              {headers.map((item, index) => (
                <div
                  key={index}
                  className={`relative md:flex justify-around items-center hidden ${
                    item.name === "Resources" ? "group" : ""
                  }`}
                >
                  <Link
                    to={item.path}
                    onClick={() => setActiveLink(item.name)}
                    className={`pb-3 text-md hover:underline cursor-pointer ${
                      activeLink === item.name
                        ? "border-b-3 border-orange-600 font-bold"
                        : "text-gray-600"
                    }`}
                  >
                    {item.name}
                  </Link>

                  {item.name === "Resources" && (
                    <div className="absolute right-3 top-full w-[650px] bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible flex gap-6 z-50 border border-gray-300">
                      <div className="w-1/2 space-y-6 p-6">
                        <ul className="space-y-4 text-lg font-medium">
                          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                            <span>📖</span>
                            <Link to="/blog"> Blogs & Articles</Link>
                          </li>
                          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                            <span>📑</span> Case Studies
                          </li>
                          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                            <span>📰</span> Press
                          </li>
                          <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                            <span>📊</span> eBook & Market
                          </li>
                        </ul>
                      </div>

                      {/* Right Card */}
                      <div className="w-1/2 bg-gray-200">
                        <div className="relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition mt-9 w-[90%] ml-4">
                          <img
                            src={ResourceImage1}
                            alt="resource"
                            className="h-52 object-cover"
                          />
                          <div className="absolute inset-0 bg-opacity-50 p-4 flex flex-col justify-end text-white">
                            <p className="text-sm font-semibold mt-4">
                              Remote Hiring
                            </p>
                            <p className="text-xs">9 MINUTES READ</p>
                            <h3 className="font-bold text-lg mt-2">
                              Why is It So Hard to Find a Remote Job Today in
                              2024? Tips to Secure the Best Role
                            </h3>
                            <button className="mt-2 text-sm font-medium flex items-center gap-1 hover:underline">
                              Read More →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Buttons */}
          <div className="hidden lg:flex gap-5 py-3">
            <p className="border-2 rounded-full px-5 hover:bg-orange-500 hover:text-white border-gray-600 font-semibold text-md cursor-pointer flex items-center py-1 hover:border-orange-500 transition-all duration-300 ">
              HIRE TALENT
              <ChevronsRight size={25} className="group-hover:text-white text-orange-500" />
            </p>

            <div className="relative group">
              <p className="border-2 rounded-full px-5 flex items-center text-md border-gray-600 font-semibold cursor-pointer hover:bg-orange-500 hover:text-white hover:border-orange-500 py-1 transition-all duration-300 ">
                APPLY FOR JOBS
                <ChevronsRight size={25} className="group-hover:text-white text-orange-500" />
                <div className="opacity-0 invisible group-hover:opacity-100 absolute top-14 right-0 text-black group-hover:visible border w-[150%] border-gray-300 shadow-md rounded-2xl py-4 bg-white px-5">
                  <p className="text-left px-5 hover:bg-gray-100 text-gray-500 rounded-md py-3">
                    Create an Account
                  </p>
                  <p className="px-5 text-gray-500 py-3 hover:bg-gray-100 rounded-md">
                    Login
                  </p>
                </div>
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

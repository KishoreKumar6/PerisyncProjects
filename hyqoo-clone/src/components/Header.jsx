import React, { useState } from "react";
import SubHeader from "../pages/SubHeader";
import ResourceImage1 from "../assets/ResourceImage1.png";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [activeLink, setActiveLink] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headers = [
    { name: "Why Hyqoo" },
    { name: "Find Jobs" },
    { name: "About Us" },
    { name: "Community" },
    { name: "Resources" },
  ];

  return (
    <div className="mx-auto max-w-[93%] relative">
      <div className="flex justify-between py-3 sticky top-0 bg-white/90 z-50">
        <div className="flex items-center">
          <div className="flex w-full gap-10">
            <a href="#" className="text-3xl font-medium pb-3 ">
              Hyqoo
            </a>

            <div className="lg:hidden absolute right-0">
              <button
                onClick={() => {
                  setMobileOpen(!mobileOpen);
                }}
              >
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
                  <p
                    key={index}
                    onClick={() => {
                      setActiveLink(item.name);
                      setMobileOpen(false);
                    }}
                    className={`cursor-pointer text-md ${
                      activeLink === item.name
                        ? "text-orange-600 font-bold"
                        : "text-gray-600"
                    }`}
                  >
                    {item.name}
                  </p>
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
                className={`relative lg:flex justify-around items-center hidden ${
                  item.name === "Resources" ? "group" : ""
                }`}
              >
                <a
                  href="#"
                  onClick={() => setActiveLink(item.name)}
                  className={`pb-3 text-md hover:underline cursor-pointer ${
                    activeLink === item.name
                      ? "border-b-3 border-orange-600 font-bold"
                      : "text-gray-600"
                  }`}
                >
                  {item.name}
                </a>

                {item.name === "Resources" && (
                  <div className="absolute right-3 top-full w-[650px] bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible  flex gap-6 z-50 border border-gray-300">
                    {/* Left Menu */}
                    <div className="w-1/2 space-y-6  p-6">
                      <ul className="space-y-4 text-lg font-medium">
                        <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                          <span>📖</span>
                          Blogs & Articles
                        </li>
                        <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                          <span>📑</span>
                          Case Studies
                        </li>
                        <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                          <span>📰</span>
                          Press
                        </li>
                        <li className="flex items-center gap-3 cursor-pointer hover:bg-gray-200 px-2 py-2 rounded-lg">
                          <span>📊</span>
                          eBook & Market
                        </li>
                      </ul>
                    </div>

                    {/* Right Card */}

                    <div className="w-1/2 bg-gray-200">
                      <div className="relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition mt-9 w-[90%] ml-4 ">
                        <img
                          src={ResourceImage1}
                          alt="resource"
                          className=" h-52 object-cover"
                        />
                        <div className="absolute inset-0  bg-opacity-50 p-4 flex flex-col justify-end text-white">
                          <p className="text-sm font-semibold mt-4">
                            Remote Hiring
                          </p>
                          <p className="text-xs">9 MINUTES READ</p>
                          <h3 className="font-bold text-lg  mt-2">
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

        <div className="hidden lg:flex gap-10 py-3">
          <p className="border-2 rounded-full px-8 hover:bg-orange-500 hover:text-white border-gray-600 font-semibold text-sm cursor-pointer flex items-center py-3 hover:border-orange-500">
            HIRE TALENT
            <img
              width="22"
              height="30"
              src="https://img.icons8.com/ios-glyphs/30/double-right--v1.png"
              alt="image"
              className="ml-3"
            />
          </p>

          <div className="relative group">
            <p className="border-2 rounded-full px-4 flex items-center text-sm border-gray-600 font-semibold cursor-pointer hover:bg-orange-500 hover:text-white hover:border-orange-500 py-3">
              APPLY FOR JOBS
              <img
                width="22"
                height="30"
                src="https://img.icons8.com/ios-glyphs/30/double-right--v1.png"
                alt="image"
                className="ml-3"
              />
              <div className="opacity-0 invisible group-hover:opacity-100 absolute top-11 right-0 text-black group-hover:visible border w-[150%] border-gray-300 shadow-md rounded-2xl py-4 bg-white px-5">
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

      <SubHeader />
    </div>
  );
};

export default Header;

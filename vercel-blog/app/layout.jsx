"use client";
import { ChevronDown, Menu } from "lucide-react";
import "./globals.css";
import DropDown from "../component/DropDown";

export default function DashboardLayout({ children }) {
  return (
    <html lang="en">
      <body className="">
        <div className="bg-zinc-50 px-3 sticky top-0 z-50">
          <div className="lg:max-w-[1250px] 2xl:max-w-[1400px] mx-auto ">
            <header className="flex justify-between py-2 ">
              <div className="flex">
                <div className="flex">
                  <div>
                    <img
                      src="https://www.freeiconspng.com/uploads/black-triangle-png-27.png"
                      className="w-8 mt-1.5"
                    />
                  </div>
                  <div className="text-2xl font-bold mt-1.5">Vercel</div>
                </div>

                <div className="lg:flex ml-4 hidden">
                  <div className="relative group text-gray-500 px-2 py-2">
                    <button className="text-sm group-hover:bg-gray-100 flex items-center cursor-pointer px-2 py-1 rounded-2xl">
                      <span>Products</span>
                      <ChevronDown className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180" />
                    </button>

                    <div className="absolute left-0 top-full z-50 hidden group-hover:block transition-all duration-200">
                      <DropDown />
                    </div>
                  </div>

                  <div className="relative group text-gray-500 px-2 py-2">
                    <button className="text-sm group-hover:bg-gray-100 flex items-center cursor-pointer px-2 py-1 rounded-2xl">
                      <span>Resources</span>
                      <ChevronDown className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180" />
                    </button>

                    <div className="absolute left-0 top-full z-50 hidden group-hover:block transition-all duration-200">
                      <DropDown />
                    </div>
                  </div>

                  <div className="relative group text-gray-500 px-2 py-2">
                    <button className="text-sm group-hover:bg-gray-100 flex items-center cursor-pointer px-2 py-1 rounded-2xl">
                      <span>Solutions</span>
                      <ChevronDown className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180" />
                    </button>

                    <div className="absolute left-0 top-full z-50 hidden group-hover:block transition-all duration-200">
                      <DropDown />
                    </div>
                  </div>
                  <div className="relative group">
                    <p className="text-sm text-gray-500 mt-2 rounded-md py-1 px-3 hover:bg-gray-100 hover:cursor-pointer">
                      Enterprise
                    </p>
                    <div className="hidden group-hover:block absolute top">
                      <DropDown />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mt-2 rounded-md py-1 px-3 hover:bg-gray-100 hover:cursor-pointer">
                      Docs
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mt-2 rounded-md py-1 px-3 hover:bg-gray-100 hover:cursor-pointer">
                      Pricing
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:flex gap-5 items-center hidden">
                <div>
                  <button className="border px-2 py-1 text-sm hover:bg-gray-100 hover:cursor-pointer rounded-md border-gray-300">
                    Log in
                  </button>
                </div>
                <div>
                  <button className="border px-2 text-sm py-1 rounded-md hover:bg-gray-100 hover:cursor-pointer  border-gray-300">
                    Contact
                  </button>
                </div>
                <div>
                  <button className="border text-sm px-2 py-1 hover:cursor-pointer  text-white bg-black rounded-md border-gray-300">
                    Sign Up
                  </button>
                </div>
              </div>
              <div className="lg:hidden mt-2 bg-white hover:cursor-pointer hover:bg-gray-100 border border-gray-300 rounded-full px-1 py-1">
                <Menu size={20} />
              </div>
            </header>
          </div>
        </div>
        <main className="bg-zinc-50">{children}</main>
      </body>
    </html>
  );
}

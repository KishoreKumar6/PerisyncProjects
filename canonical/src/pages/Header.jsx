import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import Dropdown from "../components/Dropdown";

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUseCase, setUseCase] = useState(false);
  const [showSupport, setSupport] = useState(false);
  const [showCommunity, setCommunity] = useState(false);
  const [showDownload, setDownload] = useState(false);

  const toggleDown = () => {
    setShowDropdown((prev) => !prev);
  };
  const toggleUseCase = () => {
    setUseCase((prev) => !prev);
  };
  const toggleSupport = () => {
    setSupport((prev) => !prev);
  };
  const toggleCommunity = () => {
    setCommunity((prev) => !prev);
  };
  const toggleDownload = () => {
    setDownload((prev) => !prev);
  };

  return (
    <div>
      <div className="flex gap-5">
        <div className="relative group">
          <button
            className="text-lg flex cursor-pointer"
            onClick={() => toggleDown()}
          >
            <span className={`px-5 py-3 ${showDropdown ? "bg-white/20" : ""}`}>
              Products
            </span>
            <span>
              <ChevronDown
                className={`w-4 h-4 translate-y-5 transition-all duration-200 ${
                  showDropdown ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
          {showDropdown && (
            <div
              className={`fixed z-50 transition-all duration-200 group-hover:top-11 left-0 -top-120`}
            >
              <Dropdown />
            </div>
          )}
        </div>
        <div className="relative">
          <button
            className="text-lg flex cursor-pointer"
            onClick={() => toggleUseCase()}
          >
            <span className={`px-3 py-3 ${showUseCase ? "bg-white/20" : ""}`}>
              UseCases
            </span>
            <span>
              <ChevronDown
                className={`w-4 h-4 translate-y-5 transition-all duration-200 ${
                  showUseCase ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
          {showUseCase && (
            <div className="fixed z-10 left-0 top-11">
              <Dropdown />
            </div>
          )}
        </div>{" "}
        <div className="relative">
          <button
            className="text-lg flex cursor-pointer"
            onClick={() => toggleSupport()}
          >
            <span className={`px-3 py-3 ${showSupport ? "bg-white/20" : ""}`}>
              Support
            </span>
            <span>
              <ChevronDown
                className={`w-4 h-4 translate-y-5 transition-all duration-200 ${
                  showSupport ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
          {showSupport && (
            <div className="fixed z-10 left-0 top-11">
              <Dropdown />
            </div>
          )}
        </div>{" "}
        <div className="relative ">
          <button
            className="text-lg flex cursor-pointer"
            onClick={() => toggleCommunity()}
          >
            <span className={`px-3 py-3 ${showCommunity ? "bg-white/20" : ""}`}>
              Community
            </span>
            <span>
              <ChevronDown
                className={`w-4 h-4 translate-y-5 transition-all duration-200 ${
                  showCommunity ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
          {showCommunity && (
            <div className="fixed z-10 left-0 top-11">
              <Dropdown />
            </div>
          )}
        </div>{" "}
        <div className="relative">
          <button
            className="text-lg flex cursor-pointer"
            onClick={() => toggleDownload()}
          >
            <span
              className={`px-3 shrink-0  py-3 ${
                showDownload ? "bg-white/20" : ""
              }`}
            >
              Download Ubuntu
            </span>
            <span>
              <ChevronDown
                className={`w-4 h-4 translate-y-5 transition-all duration-200 ${
                  showDownload ? "rotate-180" : ""
                }`}
              />
            </span>
          </button>
          {showDownload && (
            <div className="fixed z-10 left-0 top-11">
              <Dropdown />
            </div>
          )}
        </div>{" "}
      </div>
    </div>
  );
};

export default Header;

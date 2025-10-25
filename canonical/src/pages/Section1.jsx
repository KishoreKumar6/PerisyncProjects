import React from "react";
import { Info } from "lucide-react";

export const Section1 = () => {
  return (
    <div className="mt-15">
      <div className="flex">
        {/* {left} */}
        <div className="w-full lg:w-1/2">
          <div>
            <p className="text-3xl lg;text-5xl font-bold">
              Register for Ubuntu Summit 25.10
            </p>
            <p className="mt-5 lg:text-lg">
              Join our livestream on Oct 23-24 celebrating the world of open
              source, where you can interact with the community from all over
              the world.
            </p>
          </div>
          <div className="border-t py-3 mt-12 flex gap-10 border-[#4D4D4D]">
            <button className="bg-green-700 hover:bg-green-800 hover:cursor-pointer text-lg text-white px-5 py-2">
              Register for free
            </button>
            <div className="text-blue-400 hover:underline hover:cursor-pointer text-lg translate-2">
              View the timetable ›
            </div>
          </div>
        </div>
        {/* {right} */}
        <div className="mx-auto hidden lg:block">
          <img
            src="https://assets.ubuntu.com/v1/7e341c7f-questing-quokka-bg.svg"
            className="w-75"
          />
        </div>
      </div>

      <div className="border border-[#4D4D4D] px-5 py-5 border-l-blue-500  mt-10 sm:mt-20">
        <div className="flex gap-6">
          <div>
            {" "}
            <Info size={18} className="text-blue-500 translate-y-4" />
          </div>
          <div>
            <p className="text-violet-500 text-lg">
              The Standard Support period for Ubuntu 20.04 LTS has ended.
              Discover your options.
            </p>
            <p>Take action today</p>
          </div>
        </div>
      </div>

      <div className="border-t border-b sm:flex gap-5 border-[#4D4D4D] mt-10 sm:mt-20">
        <div className="sm:w-2/3 mt-8 sm:mb-20">
          <p className="text-4xl font-bold">Modern enterprise open source</p>
          <p className="text-4xl mt-3">
            Security, support, and managed services from the publisher of
            Ubuntu.{" "}
          </p>
          <div className="py-3 mt-10 flex gap-10 border-[#4D4D4D]">
            <button className="bg-green-700 hover:bg-green-800 hover:cursor-pointer text-lg text-white px-5 py-2">
              Get Ubuntu Pro
            </button>
            <div className="text-blue-400 hover:underline hover:cursor-pointer text-lg translate-2">
              Access a 30-day free trial ›
            </div>
          </div>
        </div>
        <div className="w-1/3 mt-3">
          <div className="w-full border-b border-[#4D4D4D]">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_102/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F66d21279-aws.png"
              className="w-12"
            />
          </div>
          <div className="w-full border-b border-[#4D4D4D]">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_252/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fd24afe72-azure.png"
              className="w-30"
            />
          </div>
          <div className="w-full border-b border-[#4D4D4D]">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_196/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F79de55f4-att.png"
              className="w-30"
            />
          </div>
          <div className="w-full border-[#4D4D4D]">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_328/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F5c8b5aef-google%20cloud.png"
              className="w-40"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

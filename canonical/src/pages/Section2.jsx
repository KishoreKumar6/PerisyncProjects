import React from "react";
import { CircleCheck } from "lucide-react";

const Section2 = () => {
  return (
    <div className="mt-3 h-full border-t border-gray-500 ">
      <div className="border-b border-[#4D4D4D] pb-20 mt-4">
        <p className="text-3xl lg:text-5xl">
          Latest news from{" "}
          <span className="text-[#2596be] font-bold hover:underline hover:cursor-pointer">
            our blog ›
          </span>
        </p>
        <div className="grid sm:grid-cols-2 gap-10 grid-cols-1 lg:grid-cols-4 mt-10">
          <div className="font-bold ">
            <p>23 October 2025</p>
            <p className="text-[#2596be] mt-3 hover:underline hover:cursor-pointer">
              Introducing Canonical Academy
            </p>
          </div>
          <div className="font-bold ">
            <p>23 October 2025</p>
            <p className="text-[#2596be] mt-3 hover:underline hover:cursor-pointer">
              Introducing silicon-optimized inference snaps
            </p>
          </div>{" "}
          <div className="font-bold ">
            <p>23 October 2025</p>
            <p className="text-[#2596be] mt-3 hover:underline hover:cursor-pointer">
              ESWIN Computing launches the EBC7702 Mini-DTX Mainboard with
              Ubuntu 24.04 LTS{" "}
            </p>
          </div>{" "}
          <div className="font-bold ">
            <p>SPOTLIGHT</p>
            <p className="text-[#2596be] mt-3 hover:underline hover:cursor-pointer">
              Canonical announces new optimized Ubuntu image for Thundercomm
              RUBIK Pi 3
            </p>
          </div>{" "}
        </div>
      </div>

      <div className="mt-5 lg:flex gap-5">
        {/* {left} */}
        <div className="lg:w-1/2">
          <p className="text-3xl lg:text-5xl font-bold">
            Energize your engineers
          </p>
          <p className="text-3xl lg:text-5xl">
            Better security. More packages. Newer tools. All your open source,
            from cloud to edge.
          </p>
          <p className="text-lg mt-10">
            Loved by developers and trusted by enterprises. Ubuntu is the first
            pick for organizations to support their software infrastructure and
            the OS chosen by 66% of experienced developers.{" "}
            <span className="text-white/60">
              (HackerEarth, Developer Survey, 2020)
            </span>
          </p>
          <div className="mt-10">
            <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Authentically open source
            </p>
            <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Secure by design
            </p>{" "}
            <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              A release cadence you can depend on
            </p>{" "}
            <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Stability through long term support
            </p>{" "}
          </div>
          <div className="mt-5">
            <p className="text-lg py-5 border-b mt-5 border-[#4D4D4D]">
              That’s why Ubuntu supports the fastest, biggest, and most
              successful digital operations.
            </p>
            <p className="text-[#2596be] mt-4 hover:underline hover:cursor-pointer">
              {" "}
              Download our guide to adopting Linux securely in your enterprise ›
            </p>
            <p className="text-[#2596be] hover:underline hover:cursor-pointer">
              {" "}
              Build your AI models on Ubuntu ›{" "}
            </p>
          </div>
        </div>
        {/* {Right} */}
        <div className="mx-auto mt-7 lg:mt-0 md:hidden lg:block">
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_1036/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fa0ca630d-woman-computer%401x.jpg"
            className="w-150 mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Section2;

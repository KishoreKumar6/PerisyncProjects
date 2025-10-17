import React from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Family Law",
    description:
      "Compassionate guidance through life’s most sensitive matters — from divorce to custody and adoption.",
  },
  {
    title: "Personal Injury",
    description:
      "Fighting for the compensation you deserve after accidents, injuries, and unexpected harm.",
  },
  {
    title: "Business Law",
    description:
      "Strategic legal support for businesses of all sizes — contracts, compliance, and growth solutions.",
  },
  {
    title: "Estate Law",
    description:
      "Reliable counsel for property transactions, disputes, and lease agreements protecting your investments.",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-[#e4dbc9] py-20 mx-auto w-[80%]">
      <div className="px-20 ">
        <p className="text-gray-400 text-sm mb-6">// Services</p>
        <div>
          <div className="grid grid-cols-3 gap-70 group">
            <div className="border border-gray-100 rounded-b-2xl bg-gradient-to-b  from-[#e4d2ae] via-[#d7c9aa] h-100 w-100 border-t rounded-t-full text-center mt-50">
              <p className="mt-15 text-4xl font-bold">Family value</p>
              <p className="w-[70%] mx-auto mt-10 text-xl">
                "Fighting for the compensation you deserve after accidents,
                injuries, and unexpected harm."
              </p>
              <button className="flex text-xl border mt-10 gap-2 bg-dark mx-auto px-5 py-2 rounded-full cursor-pointer hover:text-white font-medium hover:bg-[#333] transition">
                Let’s Talk{" "}
                <span className="bg-black px-1 rounded-full py-1">
                  <ArrowUpRight size={16} className="text-white" />
                </span>
              </button>
            </div>
            <div className="">
              <div className="border border-gray-100 text-center mb-10 rounded-t-2xl bg-gradient-to-b from-[#e4d2ae] via-[#d7c9aa] h-100 w-100 border-t rounded-b-full">
                <p className="mt-15 text-4xl  font-bold">Personal Injury</p>
                <p className="w-[70%] mx-auto mt-10 text-xl">
                  "Compassionate guidance through life’s most sensitive matters
                  — from divorce to custody and adoption."
                </p>
                <button className="flex text-xl border mt-10 gap-2 bg-dark mx-auto px-5 py-2 rounded-full cursor-pointer hover:text-white font-medium hover:bg-[#333] transition">
                  Let’s Talk{" "}
                  <span className="bg-black px-1 rounded-full py-1">
                    <ArrowUpRight size={16} className="text-white" />
                  </span>
                </button>
              </div>
              <div className="border border-gray-100  rounded-b-2xl bg-gradient-to-b  from-[#e4d2ae] via-[#d7c9aa] h-100 w-100 border-t rounded-t-full text-center">
                <p className="mt-15 text-4xl font-bold">Business Law</p>
                <p className="w-[70%] mx-auto mt-10 text-xl">
                  "Strategic legal support for businesses of all sizes —
                  contracts, compliance, and growth solutions."
                </p>
                <button className="flex text-xl border mt-10 gap-2 bg-dark mx-auto px-5 py-2 rounded-full cursor-pointer hover:text-white font-medium hover:bg-[#333] transition">
                  Let’s Talk{" "}
                  <span className="bg-black px-1 rounded-full py-1">
                    <ArrowUpRight size={16} className="text-white" />
                  </span>
                </button>
              </div>
            </div>
            <div className="border border-gray-100  rounded-b-2xl bg-gradient-to-b  from-[#e4d2ae] via-[#d7c9aa] h-100 w-100 border-t rounded-t-full text-center mt-50">
              <p className="mt-15 text-4xl font-bold">Estate Law</p>
              <p className="w-[70%] mx-auto mt-10 text-xl">
                "Reliable counsel for property transactions, disputes, and lease
                agreements protecting your investments."
              </p>
              <button className="flex text-xl border mt-10 gap-2 bg-dark mx-auto px-5 py-2 rounded-full cursor-pointer hover:text-white font-medium hover:bg-[#333] transition">
                Let’s Talk{" "}
                <span className="bg-black px-1 rounded-full py-1">
                  <ArrowUpRight size={16} className="text-white" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

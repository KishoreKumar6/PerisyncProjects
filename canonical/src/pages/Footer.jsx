import React from "react";
import {
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  MapPinCheckInside,
  Wifi,
} from "lucide-react";

const Footer = () => {
  const left = [
    {
      name: "OpenStack",
      question: "what is OpenStack Managed Consulting Install Support",
    },
    { name: "Ceph", question: "What is Ceph Managed Consulting Docs Install" },
    {
      name: "Kubernetes",
      question: "What is Kubernetes Managed Install Docs Resources",
    },
    {
      name: "Managed Services ",
      question: "OpenStack Kubernetes Ceph Apps Firefighting",
    },
    {
      name: "AI / ML ",
      question: "Consulting Data Science",
    },
    {
      name: "Robotics ",
      question: "ROS ESM What is ROS Community Docs ",
    },
    {
      name: "IoT",
      question: "App store Embedded Linux Management ",
    },
    {
      name: "Ubuntu Core ",
      question: "Features Success stories Services Docs ",
    },
    {
      name: "Ubuntu Desktop ",
      question: "What is Ceph Managed Consulting Docs Install",
    },
    {
      name: "Ubuntu Server ",
      question: "Organizations Developers Flavors WSL ",
    },
    {
      name: "Cloud ",
      question:
        "What is cloud computing What is private cloud What is hybrid cloud What is multi-cloud  ",
    },
    {
      name: "Security ",
      question:
        "Platform Security ESM Livepatch Security standards CVEs Notices Assurances ",
    },
    {
      name: "Security ",
      question:
        "Platform Security ESM Livepatch Security standards CVEs Notices Assurances ",
    },
    {
      name: "Landscape  ",
      question: "Features Managed Compare Install Docs Log in to Landscape  ",
    },
    {
      name: "Containers",
      question:
        "What are containers Chiseled Ubuntu Chiseled and .NET Container Build Service ",
    },
    {
      name: "Downloads ",
      question: "Desktop Server Core Cloud",
    },
    {
      name: "Support ",
      question: "Your subscriptions Account users Pricing Discourse ",
    },
    {
      name: "Pricing  ",
      question: "Desktops Devices ",
    },
    {
      name: "Solutions",
      question:
        "AI Data Infrastructure Managed IT services Open source security IoT and devices Cloud",
    },
  ];

  return (
    <div className="mt-15">
      <div>
        {left.map((l, i) => (
          <div key={i}>
            <div className="border-t text-[#2596be] border-[#4D4D4D] py-4 grid grid-cols-2 lg:grid-cols-3">
              <div className="hover:underline hover:cursor-pointer w-fit">
                {l.name}
              </div>
              <div className="hover:underline hover:cursor-pointer hidden sm:block  lg:w-170">
                {l.question}
              </div>
            </div>
          </div>
        ))}
        <div className="grid lg:grid-cols-3 border-t py-4 border-[#4D4D4D]">
          <div className="py-3">Sectors</div>
          <div className="text-[#2596be]">
            Automotive Industrial Public sector Telco Finance
          </div>
        </div>
        <div className="grid lg:grid-cols-3 border-t mt-4 py-4 border-[#4D4D4D]">
          <div>
            <button className="bg-green-700 hover:bg-green-800 hover:cursor-pointer text-lg text-white px-5 py-2">
              Contact Us
            </button>
          </div>
          <div className="text-[#2596be]  mt-4 lg:mt-0">
            About us Community Careers Blog Resources Press centre
          </div>
          <div className="flex  gap-5 h-7 mt-4 lg:mt-0">
            <div className="border bg-white/20 px-1 py-1 rounded-full text-white hover:cursor-pointer hover:bg-gray-500">
              <Twitter size={18} />
            </div>
            <div className="border bg-white/20 px-1 py-1 rounded-full text-white hover:cursor-pointer hover:bg-blue-500">
              <Facebook size={18} />
            </div>
            <div className="border px-1 py-1 rounded-full bg-white/20 text-white hover:cursor-pointer hover:bg-blue-600">
              <Linkedin size={18} />
            </div>
            <div className="border px-1 py-1 rounded-full bg-white/20 text-white hover:cursor-pointer hover:bg-red-500">
              <Instagram size={18} />
            </div>
            <div className="border px-1 py-1 rounded-full bg-white/20 text-white hover:cursor-pointer hover:bg-red-500">
              <Youtube size={18} />
            </div>
            <div className="border px-1 py-1 rounded-full bg-white/20 text-white hover:cursor-pointer hover:bg-gray-500">
              <MapPinCheckInside size={18} />
            </div>
            <div className="border px-1 py-1 rounded-full bg-white/20 text-white hover:cursor-pointer hover:bg-gray-500">
              <Wifi size={18} />
            </div>
          </div>
        </div>
        <div className="grid lg:grid-cols-3 border-t mt-10 py-4 border-[#4D4D4D]">
          <div className="">© 2025 Canonical Ltd.</div>
          <div className="">
            Ubuntu and Canonical are registered trademarks of Canonical.
          </div>
        </div>
        <div className="grid lg:grid-cols-3 border-t py-4 border-[#4D4D4D]">
          <div className=""></div>
          <div className="text-[#2596be] lg:w-160">
            Legal information Data privacy{" "}
            <span className="text-violet-500">
              Manage your tracker settings{" "}
            </span>{" "}
            Report a bug on this site
          </div>
        </div>
        <div className="h-30"></div>
      </div>
    </div>
  );
};

export default Footer;

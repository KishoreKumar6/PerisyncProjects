import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  const headerSec = [
    {
      icon: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Group.webp",
      title: "25 years of experience managing global talent",
      description:
        "Hyqoo talent professionals have a proven track record of shared success. For over 25 years, they have created custom-built teams of tech professionals with a specialization in enterprise clients.",
    },
    {
      icon: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Globe-alt.webp",
      title:
        "A talent network of more than 14 million, with 10 million based in the U.S.",
      description:
        "Hyqoo talent professionals have a proven track record of shared success. For over 25 years, they have created custom-built teams of tech professionals with a specialization in enterprise clients.",
    },
    {
      icon: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Lightning-bolt.webp",
      title: "Worked with 50% of the Fortune 500 and Global 1000",
      description:
        "Hyqoo talent professionals have a proven track record of shared success. For over 25 years, they have created custom-built teams of tech professionals with a specialization in enterprise clients.",
    },
  ];
  const leader = [
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Avatar-1.webp",
      name: "Hiten Patel",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Atul-Kumar-1.webp",
      name: "Atul kumar",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Rubina-M.jpg",
      name: "Kunal patel",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Kunal-Patel.webp",
      name: "Rick Balzano",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/image001.webp",
      name: "Amit prabhakar",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Amit-Prabhakar.jpg",
      name: "Rubina Mundra",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Avatar-1.webp",
      name: "Hiten Patel",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Avatar-1.webp",
      name: "Hiten Patel",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Avatar-1.webp",
      name: "Hiten Patel",
      role: "Chairman",
      linkedin: "https://hyqoo.b-cdn.net/WebsiteAssets/images/linkedin.webp",
    },
  ];
  return (
    <div>
      <section className="mx-auto w-[93%]">
        <div className="flex justify-between  lg:flex-row items-center lg:items-start px-4 lg:px-0 flex-col ">
          <div className="w-9/10">
            <div className="flex justify-center lg:justify-start"></div>
            <h1 className="lg:text-[320%] font-extrabold mt-5 text-center lg:text-left text-[200%] sm:text-[250%] md:text-[280%]">
              About Us
            </h1>
            <p className="text-center lg:text-left text-xl text-gray-600 mt-5">
              Hyqoo (Hi-Q) is a Talent Cloud Platform providing global, remote,
              vetted talent on demand across Data, Cloud, Cybersecurity, AI,
              Software, and Product Engineering. In a globalized world finding
              talent presents companies of all sizes with new challenges and new
              opportunities. With decades of experience specializing in the
              needs of enterprise clients, Hyqoo adaptively matches talent with
              businesses, ensuring they get the on-demand expertise they need
              for projects of all sizes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 ">
              {headerSec.map((item, index) => {
                return (
                  <div key={index} className=" rounded-2xl px-7 py-5 ">
                    <img
                      src={item.icon}
                      className="bg-orange-600 rounded-lg h-9 px-2 py-2"
                    ></img>
                    <p className="font-bold mt-7 text-2xl">{item.title}</p>
                    <p className="text-gray-500 mt-4 text-xl">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          {/* {Right side content} */}
          <div className="relative w-1/2 mt-10 lg:mt-30">
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/images/Banner-image.webp"></img>
          </div>
        </div>
        <div className="text-center text-xl text-gray-500 mt-7">
          <p>We’re trusted by some of the best</p>
          <div className="flex justify-between mt-18 flex-wrap">
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/16_ACD.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/5_viacom.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/13_redhat.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/10_sunchemical.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/15_hyatt.webp" />
          </div>
        </div>
      </section>

      <section className="mt-20">
        <div className="relative">
          <img
            src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2Fabout-banner.png&w=1920&q=75"
            className="bg-gradient-to-r from-[#EB532E]"
          />
          <p className="text-white absolute bottom-60 text-6xl flex flex-wrap left-80 text-center">
            Worked with 50% of the <br></br> fortune 500 and Global 1000
          </p>
          <div className="relative w-[90%] rounded-2xl bottom-10 bg-white border-b mx-auto border-gray-300">
            <p className="text-3xl py-8 px-8 font-bold">Meet our leadership</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 ">
              {leader.map((item, index) => {
                return (
                  <Link
                    to="#"
                    key={index}
                    className="rounded-2xl px-7 py-5 text-center"
                  >
                    <div className="flex gap-10 hover:bg-blue-50 cursor-pointer rounded-full">
                      <img
                        src={item.image}
                        className="h-25 w-25 rounded-full"
                      />
                      <div>
                        <p className="font-bold mt-3 text-xl">{item.name}</p>
                        <p className="text-orange-600 text-xl border mt-2 mb-2 font-bold">
                          {item.role}
                        </p>
                        <img src={item.linkedin} className="h-5"></img>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

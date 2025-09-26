import React, { useState } from "react";

import LineImage from "../assets/lineImage.png";
import { UserCheck, BookOpen, Glasses, Users, Globe } from "lucide-react";

const Community = () => {
  const events = [
    {
      image:
        "https://hyqoo.b-cdn.net/WebsiteAssets/images/Wolenberg-Silva-1-1.webp",
      tech: [
        {
          role1: "AI",
          role2: "Machine Learning",
          role3: "Technology",
        },
      ],
      title:
        "Empowering Careers: Navigating the Dynamics of Power Platform Professions",
      time: "March 27th, 11:00 AM ET",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/11.webp",
      tech: [
        {
          role1: "AI",
          role2: "Machine Learning",
          role3: "Technology",
        },
      ],
      title:
        "Empowering Careers: Navigating the Dynamics of Power Platform Professions",
      time: "March 27th, 11:00 AM ET",
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Feb-24th-1.webp",
      tech: [
        {
          role1: "AI",
          role2: "Machine Learning",
          role3: "Technology",
        },
      ],
      title:
        "Empowering Careers: Navigating the Dynamics of Power Platform Professions",
      time: "March 27th, 11:00 AM ET",
    },
  ];

  const gameChanger = [
    {
      icon: "https://hyqoo.b-cdn.net/WebsiteAssets/icons/Icon-5.webp",
      title: "Benefit from long-term professional development",
      description: [
        {
          point1: "Deepen your current skills",
          point2: "Deepen your current skills",
          point3: "Deepen your current skills",
        },
      ],
    },
    {
      icon: "https://hyqoo.b-cdn.net/WebsiteAssets/icons/Icon-5.webp",
      title: "Benefit from long-term professional development",
      description: [
        {
          point1: "Deepen your current skills",
          point2: "Deepen your current skills",
          point3: "Deepen your current skills",
        },
      ],
    },
    {
      icon: "https://hyqoo.b-cdn.net/WebsiteAssets/icons/Icon-7.webp",
      title: "Drive innovation",
      description: [
        {
          point1: "Deepen your current skills",
          point2: "Deepen your current skills",
          point3: "Deepen your current skills",
        },
      ],
    },
  ];

  const faqs = [
    {
      question: "What is Hyqoo Circle?",
      answer:
        "Hyqoo Circle is an exclusive space within our company. It's like a special hub where our talents can get mentorship, learn new things, connect with other talented individuals, and access exclusive job opportunities.",
    },
    {
      question: "Who can join the community?",
      answer:
        "Anyone who is passionate, skilled, and eager to grow their career while contributing to our talent network is welcome to join.",
    },
    {
      question: "What are the perks of joining Hyqoo Circle?",
      answer:
        "Joining Hyqoo Circle is not like joining any other community - it's about shaping both professional and personal brands. Our community provides a stage for talents to shine, whether they're speaking or writing. Every member can actively participate in the interview process for new talents and reap rewards for their contributions. Moreover, special community programs ensure that talents are not only acknowledged but also generously rewarded for their achievements.",
    },
    {
      question: "Does one need to pay for membership?",
      answer:
        "No, membership in Hyqoo Circle is a complimentary privilege extended exclusively to our deployed and fully curated talents. It is a lifelong offering, provided at no cost as part of our commitment to nurturing and empowering our elite professionals.",
    },
    {
      question:
        "Does one need to be actively working on a client to be a part of the community?",
      answer:
        "While active client engagement is not mandatory for Hyqoo Circle membership, talents must have successfully passed the curation process to join. We strongly encourage these talents to complete their profiles fully as it enhances their visibility to our clients and increases their chances of being employed. In Hyqoo Circle our talents will find a supportive and nurturing environment to excel and develop, regardless of their current project status.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(false);
  const toggleFAQ = (index) => {
    console.log("index",index)
    setOpenIndex(openIndex === index ? false : index);
  };
  console.log("open", openIndex);

  return (
    <div>
      <section className="mx-auto w-[93%]">
        <div className="flex justify-between  lg:flex-row items-center lg:items-start px-4 lg:px-0 flex-col ">
          <div className="mt-17 w-1/2">
            <div className="flex justify-center lg:justify-start">
              <img src={LineImage} className="w-[50%]" />
            </div>
            <h1 className="lg:text-[320%] font-extrabold mt-5 text-center lg:text-left text-[200%] sm:text-[250%] md:text-[280%]">
              Hyqoo Circle
            </h1>
            <p className="text-center lg:text-left text-xl text-gray-600 mt-5">
              Introducing HYQOO CIRCLE, our global program offering mentorship
              and learning, networking, events, and more for our unique
              community of Hyqoo talent.
            </p>
            <div className="text-center lg:text-left">
              <button className="border rounded-full px-4 py-3 hover:bg-orange-700 cursor-pointer mt-5 bg-orange-600 text-white font-semibold">
                JOIN US
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="flex">
              <svg
                className="absolute right-65 hidden lg:flex"
                width="375"
                height="600"
                viewBox="0 0 375 550"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.957031 -62.5845L226.945 306.928L0.957031 677.584H139.056L374.099 306.928L139.056 -62.5845H0.957031Z"
                  fill="url(#paint0_linear_199_11223)"
                ></path>
                <defs>
                  <linearGradient
                    id="paint0_linear_199_11223"
                    x1="-0.929851"
                    y1="-59.4114"
                    x2="504.299"
                    y2="413.617"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#ececec"></stop>
                    <stop offset="1" stopColor="#ececec"></stop>
                  </linearGradient>
                </defs>
              </svg>
              <svg
                className="hidden lg:flex"
                width="375"
                height="600"
                viewBox="0 0 375 550"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.957031 -62.5845L226.945 306.928L0.957031 677.584H139.056L374.099 306.928L139.056 -62.5845H0.957031Z"
                  fill="url(#paint0_linear_199_11223)"
                ></path>
                <defs>
                  <linearGradient
                    id="paint0_linear_199_11223"
                    x1="-0.929851"
                    y1="-59.4114"
                    x2="504.299"
                    y2="413.617"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#D0DAE6"></stop>
                    <stop offset="1" stopColor="#92A6BF"></stop>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="absolute lg:bottom-10 right-0 lg:w-[140%] w-full bottom-15 hidden lg:flex">
              <img
                src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2F09.webp&w=640&q=75"
                className="h-120 w-[240%] rounded-full border-7 border-red-400 "
              />
              <img
                src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2F08.webp&w=640&q=75"
                className="h-120 w-[240%] rounded-full absolute bottom-0 right-40 border-7 border-red-400"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-3xl font-extrabold text-black">
            Our Community Values
          </h2>
        </div>

        {/* 3 cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto ">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-25 h-25 flex items-center justify-center rounded-full bg-red-100 group-hover:bg-white group-hover:border-5 group-hover:border-red-200">
              <BookOpen className="w-8 h-8 text-red-500 hover:h-10 group-hover:scale-120" />
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-gray-900">
              Access and Opportunity
            </h3>
            <p className="mt-2 text-gray-600 text-lg">
              Join an elite community building technologies the entire world
              uses at Fortune 500 companies.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-25 h-25 flex items-center justify-center rounded-full bg-red-100  group-hover:bg-white group-hover:border-5 group-hover:border-red-200">
              <Glasses className="w-8 h-8 text-red-500 group-hover:scale-120" />
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-gray-900">
              Work On Your Terms
            </h3>
            <p className="mt-2 text-gray-600 text-lg">
              Hyqoo offers flexible positions for a global workforce. Whether at
              home or the office, Hyqoo lets you work how you want.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-25 h-25 flex items-center justify-center rounded-full bg-red-100 group-hover:bg-white group-hover:border-5 group-hover:border-red-200">
              <Users className="w-8 h-8 text-red-500 group-hover:scale-120" />
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-gray-900">
              Earn Competitive Rates
            </h3>
            <p className="mt-2 text-gray-600 text-lg">
              Charge what your skills are actually worth and get regular, secure
              payments that are always on time.
            </p>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 mt-15 gap-10 max-w-3xl mx-auto ">
            <div className="flex flex-col items-center text-center group">
              <div className="w-25 h-25 flex items-center justify-center rounded-full bg-red-100 group-hover:bg-white group-hover:border-5 group-hover:border-red-200">
                <Globe className="w-8 h-8 text-red-500 hover:h-10 group-hover:scale-120" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-gray-900">
                Grow Your Professional Network
              </h3>
              <p className="mt-2 text-gray-600 text-lg">
                Make the real-world connections that will help your career while
                learning from a community of like minded developer peers.
              </p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-25 h-25 flex items-center justify-center rounded-full bg-red-100 group-hover:bg-white group-hover:border-5 group-hover:border-red-200">
                <UserCheck className="w-8 h-8 text-red-500 group-hover:scale-120" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-gray-900">
                A Partner for Your Career Goals
              </h3>
              <p className="mt-2 text-gray-600 text-lg">
                Hyqoo offers you free access to a wide range of technical
                learning courses and elite technical certifications. Along with
                these resources, you receive personalised career coaching to
                support and enhance your professional development.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <button className="border rounded-full px-8 mt-8 py-3 hover:bg-orange-700 cursor-pointer bg-orange-600 text-white font-semibold">
              JOIN US
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="mt-15">
          <div className="flex justify-center ">
            <img src={LineImage} className="w-[20%]" />
          </div>
          <p className="text-center text-3xl font-bold mt-10">
            Meet our Hyqoo Ambassadors
          </p>
          <p className="text-xl text-center mt-5 text-gray-600">
            Our ambassadors come from around the world and are foundational to
            our community experience and impact.
          </p>

          <section className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-12">
            {/* Left Side (Text) */}
            <div className="md:w-2/3 text-center md:text-left">
              <h2 className="text-2xl font-bold text-gray-900 text-center">
                Tiberiu Trocaru
              </h2>
              <p className="text-gray-600 text-xl mt-1 text-center">
                Barcelona, Spain
              </p>
              <p className="text-gray-500 text-center text-xl">
                Strategic Pricing Analyst
              </p>
              <div className="w-20 border-b-2 border-orange-500 my-10 mx-auto md:mx-0"></div>
              <p className="text-gray-700 text-xl">
                “Eighty percent of success is showing up.’ That’s what the Hyqoo
                community means to me—a place where simply being present,
                listening, and supporting each other makes all the difference.”
              </p>

              {/* Small circle avatars */}
              <div className="flex items-center gap-4 mt-6 justify-center md:justify-start">
                <img
                  src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2Ftiberiu-trocaru.jpg&w=384&q=75"
                  alt="profile1"
                  className="w-12 h-12 rounded-full border-2 border-orange-500"
                />
                <img
                  src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2FMarchela-Hyqoo.jpg&w=384&q=75"
                  alt="profile2"
                  className="w-12 h-12 rounded-full border-2 border-gray-300"
                />
                <img
                  src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2FMicrosoftTeams-image-12.jpg&w=384&q=75"
                  alt="profile3"
                  className="w-12 h-12 rounded-full border-2 border-gray-300"
                />
              </div>
            </div>

            {/* Right Side (Image) */}
            <div className="mt-8 md:mt-0 md:w-1/3 flex justify-center">
              <img
                src="https://hyqoo.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2FWebsiteAssets%2Fimages%2FMicrosoftTeams-image-12.jpg&w=384&q=75"
                alt="Tiberiu Trocaru"
                className="w-75 h-75 rounded-full border-4 border-orange-500 object-cover"
              />
            </div>
          </section>
        </div>
      </section>

      <section className="mx-auto w-[93%]">
        <div className="mt-15">
          <div className="flex justify-center ">
            <img src={LineImage} className="w-[20%]" />
          </div>
          <p className="text-center text-3xl font-bold mt-10">
            Hyqoo Events Around the World
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-15 gap-12 mx-auto max-w-7xl">
            {events.map((item, index) => {
              return (
                <div
                  key={index}
                  className="border rounded-xl border-gray-300 hover:shadow-2xl hover:border-orange-600"
                >
                  <img
                    className="object-cover w-full h-100 rounded-lg"
                    src={item.image}
                  />
                  <div>
                    {item.tech.map((tec, ind) => (
                      <div
                        key={ind}
                        className="px-5 flex flex-wrap justify-around"
                      >
                        <label className="text-blue-600 bg-blue-100 px-8 py-1 rounded-full font-semibold">
                          {tec.role1}
                        </label>
                        <label className="text-blue-600 bg-blue-100 px-8 py-1 rounded-full font-semibold">
                          {tec.role2}
                        </label>
                        <label className="text-blue-600 bg-blue-100 px-8 py-1 rounded-full font-semibold mt-4">
                          {tec.role3}
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="px-4">
                    <p className="text-left text-xl font-bold mt-5">
                      {item.title}
                    </p>
                    <p className="text-left text-xl mt-8 pb-4 font-bold text-gray-600">
                      {item.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6">
        <div className="mt-15 mx-auto max-w-7xl">
          <div className="flex justify-center ">
            <img src={LineImage} className="w-[20%]" />
          </div>
          <p className="text-center text-3xl font-bold mt-10">
            Why is this a game changer for all of us?
          </p>
          <p className="text-center text-xl text-gray-500 mt-10 max-w-4xl mx-auto">
            Our HYQOO CIRCLES offer a unique approach to global communities like
            our own. We don’t just connect you with peers and leave the rest to
            you. We help you achieve and maximize your potential, all while
            enjoying flexibility and exclusive opportunities with leading global
            organizations.
          </p>
          <div className="flex justify-center mt-4 lg:text-left">
            <button className="border rounded-full px-8 py-3 hover:bg-orange-700 cursor-pointer mt-5 bg-orange-600 text-white font-semibold">
              JOIN US
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10 ">
            {gameChanger.map((item, index) => {
              return (
                <div
                  key={index}
                  className=" rounded-2xl px-7 py-5 border border-gray-300 hover:shadow-2xl group"
                >
                  <img
                    src={item.icon}
                    className="rounded-lg text-white h-12 px-2 py-2 group-hover:scale-110"
                  ></img>
                  <p className="font-semibold mt-7 text-2xl">{item.title}</p>
                  <div>
                    {item.description.map((des, i) => (
                      <div className="text-gray-600 mt-5">
                        <ul>
                          <li>{des.point1}</li>
                          <li>{des.point2}</li>
                          <li>{des.point3}</li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <div className="bg-red-100 mx-auto max-w-5xl rounded-xl mt-15 border border-red-300 py-20">
              <p className="text-5xl font-extrabold text-center ">
                Join Us on the Cutting Edge
              </p>
              <div className="text-center">
                <button className="border border-orange-600 bg-orange-600 text-white px-5 py-3 rounded-full cursor-pointer hover:bg-orange-700 mt-10">
                  Get Started{" "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-8">FAQs</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-300 pb-6">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left font-semibold text-2xl focus:outline-none"
              >
                {faq.question}
                <span className="text-2xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <p className="mt-3 text-xl text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Community;

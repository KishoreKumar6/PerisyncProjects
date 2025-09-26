import React, { useState } from "react";
import LineImage from "../assets/lineImage.png";
import HeaderImage from "../assets/HeaderImage.png";
import slideImage1 from "../assets/slideImage1.png";

import {
  Key,
  Laptop,
  Handshake,
  User,
  MapPin,
  Clock,
  BriefcaseBusiness,
  Lightbulb,
  SquareCheckBig,
  SquareUser,
  MessageCircle,
  UserRoundPen,
  Star,
  X,
} from "lucide-react";
import videoImage from "../assets/videoImage.png";

const SubHeader = () => {
  const jobs = [
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
    {
      role: "Fronted developer",
      subRole: "Senior Angular Developer",
      experience: "5+ year of experience",
      hire: "permanent hire",
      description: "Javascript(ES6+), Typescript, RESTful APIs",
      location: "Remote",
    },
  ];
  const [work, setWork] = useState(jobs);

  const bestFit = [
    {
      icon: <SquareCheckBig size={37} />,
      title: "The Best Fit",
      Description:
        "Our AI-powered platform pre-screens applicants, ensuring you get the best fit available.",
    },
    {
      icon: <Lightbulb size={37} />,
      title: "Technical Skills Assessment",
      Description:
        "Our AI-powered platform pre-screens applicants, ensuring you get the best fit available.",
    },
    {
      icon: <SquareUser size={37} />,
      title: "Personality Assessment",
      Description:
        "Our AI-powered platform pre-screens applicants, ensuring you get the best fit available.",
    },
    {
      icon: <MessageCircle size={37} />,
      title: "SME Interview",
      Description:
        "Our AI-powered platform pre-screens applicants, ensuring you get the best fit available.",
    },
    {
      icon: <UserRoundPen size={37} />,
      title: "Brand Yourself",
      Description:
        "Our AI-powered platform pre-screens applicants, ensuring you get the best fit available.",
    },
    {
      icon: <SquareCheckBig size={37} />,
      title: "The Best Fit",
      Description:
        "Our AI-powered platform pre-screens applicants, ensuring you get the best fit available.",
    },
  ];

  const talent = [
    {
      stars: 4,
      description:
        "I've had a fantastic journey wit Hyqoo! Working for their client has been incredible, and Hyqoo's prompt support and contractor-friendly payment method exceeded my expectations",
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Gaby-Salazar.webp",
      person: "Maria Anaya",
      role: "Software Tester",
      country: "Argentina",
    },
    {
      stars: 5,
      description:
        "I've had a fantastic journey wit Hyqoo! Working for their client has been incredible, and Hyqoo's prompt support and contractor-friendly payment method exceeded my expectations",
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/091.webp",
      person: "Gabi Zalazar",
      role: "Python Engineer",
      country: "Argentina",
    },
    {
      stars: 3,
      description:
        "I've had a fantastic journey wit Hyqoo! Working for their client has been incredible, and Hyqoo's prompt support and contractor-friendly payment method exceeded my expectations",
      image:
        "https://hyqoo.b-cdn.net/WebsiteAssets/images/maria-anaya_pic.webp",
      person: "Caesar Camacho",
      role: "Communication Engineer",
      country: "Argentina",
    },
  ];

  const [visible, setVisible] = useState(6);
  const [selectedItem, setSelectedItem] = useState(null);

  const loadMore = () => {
    setVisible((prev) => prev + 3);
  };
  const loadLess = () => {
    setVisible((prev) => prev - 6);
  };
  return (
    <div className=" mx-auto w-[93%]">
      <section>
        <div className="flex justify-between  lg:flex-row items-center lg:items-start px-4 lg:px-0 flex-col ">
          <div className="mt-17">
            <div className="flex justify-center lg:justify-start">
              <img src={LineImage} className="w-[50%]" />
            </div>
            <h1 className="lg:text-[360%] font-extrabold mt-5 text-center lg:text-left text-[200%] sm:text-[250%] md:text-[280%]">
              Fortune 500 Companies at <br /> Your Fingertips
            </h1>
            <p className="text-center lg:text-left text-lg text-gray-600 mt-5">
              Join an elite community building technologies the entire world
              uses. The Hyqoo <br /> network gives you access to opportunities
              that will transform your career.
            </p>
            <div className="text-center lg:text-left">
              <button className="border rounded-full px-4 py-3 hover:bg-orange-700 cursor-pointer mt-5 bg-orange-600 text-white font-semibold">
                JOIN HYQOO
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="flex">
              <svg
                className="absolute right-65 hidden lg:flex"
                width="375"
                height="540"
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
                height="540"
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
            <div className="absolute lg:bottom-34 right-0 lg:w-[140%] w-full bottom-15">
              <img src={HeaderImage} className="h-80 w-[240%]" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-3xl font-extrabold text-black">
            In a globalized world, opportunity is always <br></br> just around
            the corner.
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto ">
            We give the remote–first world access to the best clients and
            opportunities, investing in professional relationships to further
            your career growth and development.
          </p>
        </div>

        {/* 3 cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto ">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-25 h-25 flex items-center justify-center rounded-full bg-red-100 group-hover:bg-white group-hover:border-5 group-hover:border-red-200">
              <Key className="w-8 h-8 text-red-500 hover:h-10 group-hover:scale-120" />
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
              <Laptop className="w-8 h-8 text-red-500 group-hover:scale-120" />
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
              <Handshake className="w-8 h-8 text-red-500 group-hover:scale-120" />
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
                <User className="w-8 h-8 text-red-500 hover:h-10 group-hover:scale-120" />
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
                <Handshake className="w-8 h-8 text-red-500 group-hover:scale-120" />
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
        </div>
      </section>

      <section>
        <div>
          <h2 className="max-w-5xl mx-auto text-center text-4xl font-extrabold">
            Hear, Why Talent Choose Hyqoo ?
          </h2>
          <div>
            <div className="flex justify-center items-center mt-10">
              <video className="border-4 border-white shadow-xl h-120" controls>
                <source
                  src="https://hyqoo.b-cdn.net/WebsiteAssets/videos/vimeo1.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <div>
            <h1 className="max-w-4xl mx-auto text-center text-4xl mt-20 font-extrabold">
              Fortune 500 Companies at Your Fingertips
            </h1>
            <img src={videoImage} className="mt-15" />
          </div>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:w-full mt-15 gap-7">
          {work.slice(0, visible).map((item, index) => (
            <div key={index} className="flex justify-center">
              <div
                className="group lg:w-full lg:h-65  md:h-70 shadow-lg border-gray-300 border rounded-2xl hover:bg-orange-600 hover:cursor-pointer py-4 px-6"
                onClick={() => setSelectedItem(item)}
              >
                <p className="font-semibold text-orange-500 group-hover:text-white text-lg mb-2">
                  {item.role}
                </p>
                <p className="font-semibold text-black text-lg group-hover:text-white">
                  {item.subRole}
                  <div className="flex justify-between mt-3">
                    <p className="group-hover:text-white  flex gap-3 font-semibold text-gray-500">
                      <BriefcaseBusiness />
                      {item.experience}
                    </p>
                    <p className="text-gray-500 group-hover:text-white  flex gap-3 font-semibold  ml-15">
                      <label>
                        <Clock size={20} />
                      </label>
                      {item.hire}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 group-hover:text-white font-medium mt-4">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex gap-3 text-gray-600 group-hover:text-white font-medium mt-4">
                    <MapPin
                      className="text-gray-600 group-hover:text-white"
                      size={20}
                    />
                    <label className="font-semibold text-gray-500 group-hover:text-white">
                      {item.location}
                    </label>
                  </div>
                </p>
              </div>
            </div>
          ))}
        </div>
        {visible < work.length && (
          <div className="flex justify-center items-center">
            <button
              className="bg-orange-600 hover:bg-orange-700 cursor-pointer px-5 py-3 rounded-full mt-15 text-white hover:underline"
              onClick={() => loadMore()}
            >
              See More
            </button>
          </div>
        )}
        {visible >= work.length && (
          <div className="flex justify-center items-center">
            <button
              className="bg-orange-600 hover:bg-orange-700 cursor-pointer px-5 py-3 rounded-full mt-15 text-white hover:underline"
              onClick={() => loadLess()}
            >
              See Less
            </button>
          </div>
        )}

        {selectedItem && (
          <div className="fixed inset-0 bg-white/90 bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-2xl shadow-lg w-[90%] md:w-[70%] lg:w-[50%] p-6 relative">
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 border rounded-full cursor-pointer"
                onClick={() => setSelectedItem(null)}
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold text-orange-600 mb-3">
                {selectedItem.role}
              </h2>
              <h3 className="text-lg font-semibold mb-2">
                {selectedItem.subRole}
              </h3>
              <div className="flex justify-between mb-4">
                <p className="flex gap-2 text-gray-600 font-medium">
                  <BriefcaseBusiness /> {selectedItem.experience}
                </p>
                <p className="flex gap-2 text-gray-600 font-medium">
                  <Clock size={20} /> {selectedItem.hire}
                </p>
              </div>
              <p className="text-gray-700 mb-4">{selectedItem.description}</p>
              <div className="flex items-center gap-2 text-gray-600 font-medium">
                <MapPin /> {selectedItem.location}
              </div>
            </div>
          </div>
        )}
      </section>

      <section>
        <div>
          <div className="mt-15">
            <p className="text-center font-extrabold text-3xl">
              Be Vetted by Professionals Who Know Your Value
            </p>
            <p className="text-lg text-gray-600 text-center mt-5">
              Collaborate with us so we can best position you in the market and
              with <br></br> your future opportunities.
            </p>
          </div>
          <div className="flex justify-center text-white mt-7 ">
            <button className="bg-orange-600 px-7 hover:underline cursor-pointer hover:bg-orange-700 py-3 rounded-full">
              Apply Now
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 ">
            {bestFit.map((item, index) => {
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl px-7 py-5 hover:shadow-xl"
                >
                  <p className="text-orange-600 py-1">{item.icon}</p>
                  <p className="font-bold mt-10 text-xl">{item.title}</p>
                  <p className="text-gray-500 mt-4 ">{item.Description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="mt-15">
          <div className="flex justify-center ">
            <img src={LineImage} className="w-[20%]" />
          </div>
          <p className="text-center text-3xl font-bold mt-10">
            We Are a Partner That Will Accelerate Your Career
          </p>
          <p className="text-xl text-center mt-5 text-gray-600">
            Focus on doing the leg work on behalf of talent. Sit back and have
            your dream job delivered to your inbox.
          </p>
        </div>
        <div className="flex mt-10 ">
          {/* {left} */}
          <div className="lg:w-1/2 ">
            <div className="mt-15 flex lg:flex-col gap-15 border-l-4 text-center lg:text-left border-orange-600">
              <div className="py-8 h-90">
                <div className="ml-7">
                  <p className="text-2xl font-extrabold">Opportunity Mapping</p>
                  <p className="text-md text-gray-600 mt-3">
                    We use AI matching to find open opportunities best suited to
                    your skills.
                  </p>
                </div>
                <div className="ml-7 mt-10">
                  <p className="text-2xl font-extrabold">Talent Evaluation</p>
                  <p className="text-md text-gray-600 mt-3">
                    We use AI matching to find open opportunities best suited to
                    your skills.
                  </p>
                </div>
                <div className="ml-7  mt-10">
                  <p className="text-2xl font-extrabold">Offer & Onboarding</p>
                  <p className="text-md text-gray-600 mt-3">
                    We use AI matching to find open opportunities best suited to
                    your skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* {right} */}
          <div className="w-1/2 hidden lg:flex">
            <img src={slideImage1} className="w-200" />
          </div>
        </div>
      </section>

      <section>
        <div className="mt-15">
          <p className="text-3xl font-extrabold text-center">
            Why Talent Love Hyqoo
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-15 gap-12 mx-auto max-w-7xl">
            {talent.map((item, index) => {
              return (
                <div
                  key={index}
                  className="border rounded-xl px-8 py-10 border-gray-300 hover:shadow-xl"
                >
                  <div className="flex gap-2">
                    {Array.from({ length: item.stars }, (_, i) => (
                      <Star color="yellow" />
                    ))}
                  </div>
                  <p className="text-lg font-semibold mt-10">
                    {item.description}
                  </p>
                  <div className="flex gap-8">
                    <p>
                      <img
                        src={item.image}
                        className="w-25 rounded-full mt-17"
                      />
                    </p>
                    <div className="mt-22">
                      <p className="text-lg font-bold">{item.person}</p>
                      <p className="text-gray-600">{item.role}</p>
                      <p className="text-gray-600">{item.country}</p>
                    </div>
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
                  APPLY NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SubHeader;

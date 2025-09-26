import React from "react";
import LineImage from "../assets/lineImage.png";
import slideImage1 from "../assets/slideImage1.png";

const WhyHyqoo = () => {
  const trulyGlobal = [
    {
      video: "https://hyqoo.com/testimonials-webm/global.webm",
      title: "Truly Global",
      description:
        "We can help our clients ramp up to 100+ positions within days by proactively curating experts from our talent database of more than 14 million across 40+",
    },
    {
      video: "https://hyqoo.com/testimonials-webm/ai.webm",
      title: "Truly Global",
      description:
        "We can help our clients ramp up to 100+ positions within days by proactively curating experts from our talent database of more than 14 million across 40+",
    },
    {
      video: "https://hyqoo.com/testimonials-webm/proactive.webm",
      title: "Truly Global",
      description:
        "We can help our clients ramp up to 100+ positions within days by proactively curating experts from our talent database of more than 14 million across 40+",
    },
    {
      video: "https://hyqoo.com/testimonials-webm/rightsize.webm",
      title: "Truly Global",
      description:
        "We can help our clients ramp up to 100+ positions within days by proactively curating experts from our talent database of more than 14 million across 40+",
    },
    {
      video: "https://hyqoo.com/testimonials-webm/guaranteedquality.webm",
      title: "Truly Global",
      description:
        "We can help our clients ramp up to 100+ positions within days by proactively curating experts from our talent database of more than 14 million across 40+",
    },
    {
      video: "https://hyqoo.com/testimonials-webm/global.webm",
      title: "Truly Global",
      description:
        "We can help our clients ramp up to 100+ positions within days by proactively curating experts from our talent database of more than 14 million across 40+",
    },
  ];
  const jobCards = [
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Marko-Narvaez.webp",
      name: "Marko Narvaez",
      country: "Argentina",
      role: "Ux Product Designer",
      subRole: [
        {
          role1: "User Interface",
          role2: "UX Design",
          role3: "B2B Product Design",
        },
      ],
    },
    {
      image:
        "https://hyqoo.b-cdn.net/WebsiteAssets/images/Cristhian-Narvaez.webp",
      name: "Marko Narvaez",
      country: "Argentina",
      role: "Ux Product Designer",
      subRole: [
        {
          role1: "User Interface",
          role2: "UX Design",
          role3: "B2B Product Design",
        },
      ],
    },
    {
      image:
        "https://hyqoo.b-cdn.net/WebsiteAssets/images/Fernando-Serrano-Tejeda.webp",
      name: "Marko Narvaez",
      country: "Argentina",
      role: "Ux Product Designer",
      subRole: [
        {
          role1: "User Interface",
          role2: "UX Design",
          role3: "B2B Product Design",
        },
      ],
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Ashraf-Pasha.png",
      name: "Marko Narvaez",
      country: "Argentina",
      role: "Ux Product Designer",
      subRole: [
        {
          role1: "User Interface",
          role2: "UX Design",
          role3: "B2B Product Design",
        },
      ],
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Lucas-Carletti.webp",
      name: "Marko Narvaez",
      country: "Argentina",
      role: "Ux Product Designer",
      subRole: [
        {
          role1: "User Interface",
          role2: "UX Design",
          role3: "B2B Product Design",
        },
      ],
    },
    {
      image: "https://hyqoo.b-cdn.net/WebsiteAssets/images/Marko-Narvaez.webp",
      name: "Marko Narvaez",
      country: "Argentina",
      role: "Ux Product Designer",
      subRole: [
        {
          role1: "User Interface",
          role2: "UX Design",
          role3: "B2B Product Design",
        },
      ],
    },
  ];
  const caseStudies = [
    {
      image:
        "https://hyqoo.b-cdn.net/caseStudy/thumbnail/colleagues-working-project-discussing-details_compressed%20(1).jpg",
      title:
        "Building AI-First Delivery Teams for a Fortune 100 Tech Giant in Latin America",
      description:
        "A Fortune 100 tech giant in Latin America faced a critical challenge: traditional engineering teams couldn’t keep pace with the demands of AI delivery. Hyqoo stepped in to build AI-first delivery teams, cross",
    },
    {
      image:
        "https://hyqoo.b-cdn.net/caseStudy/thumbnail/saas-concept-collage__6_.jpg",
      title:
        "Building AI-First Delivery Teams for a Fortune 100 Tech Giant in Latin America",
      description:
        "A Fortune 100 tech giant in Latin America faced a critical challenge: traditional engineering teams couldn’t keep pace with the demands of AI delivery. Hyqoo stepped in to build AI-first delivery teams, cross",
    },
    {
      image:
        "https://hyqoo.b-cdn.net/caseStudy/thumbnail/person-working-html-computer-2-2048x1536.jpg",
      title:
        "Building AI-First Delivery Teams for a Fortune 100 Tech Giant in Latin America",
      description:
        "A Fortune 100 tech giant in Latin America faced a critical challenge: traditional engineering teams couldn’t keep pace with the demands of AI delivery. Hyqoo stepped in to build AI-first delivery teams, cross",
    },
  ];
  return (
    <div>
      <section className="mx-auto w-[93%]">
        <div className="flex justify-between  lg:flex-row items-center lg:items-start px-4 lg:px-0 flex-col ">
          <div className="mt-17">
            <div className="flex justify-center lg:justify-start">
              <img src={LineImage} className="w-[50%]" />
            </div>
            <h1 className="lg:text-[320%] font-extrabold mt-5 text-center lg:text-left text-[200%] sm:text-[250%] md:text-[280%]">
              Innovate Faster with <br></br> Hyqoo AI Cost-Efficient <br></br>{" "}
              Remote Hiring Solutions
            </h1>
            <p className="text-center lg:text-left text-lg text-gray-600 mt-5">
              Don't limit your search to local talent pools. Our advanced
              algorithms <br></br> analyze your project requirements and skill
              needs to curate a shortlist of <br></br> high-quality talent from
              our global network of over 14 million. Hyqoo AI <br></br> ensures
              you're not just filling roles, you're building a dream team with
              the <br></br> perfect blend of expertise to propel your innovation
              forward.
            </p>
            <div className="text-center lg:text-left">
              <button className="border rounded-full px-4 py-3 hover:bg-orange-700 cursor-pointer mt-5 bg-orange-600 text-white font-semibold">
                GET STARTED
              </button>
            </div>
          </div>
          {/* {Right side content} */}
          <div className="relative w-1/2">
            <video className=" h-120" autoPlay muted loop playsInline>
              <source
                src="https://hyqoo.b-cdn.net/WebsiteAssets/webm/hyqoo_detailed.webm"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-6 mx-auto max-w-7xl">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-3xl font-extrabold text-black">
            Hyqoo AI Is a Partner that Accelerates <br></br> Development and
            Deployment
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-xl">
            Hyqoo AI streamlines talent acquisition, reducing your cost-per-hire
            by up to 40%. This translates to faster project timelines and
            achieving your goals ahead of schedule. With Hyqoo AI, you'll have
            the perfect tech talent in place to fuel rapid development and
            deployment, propelling your business forward.
          </p>
        </div>

        {/* 3 cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 ">
          {trulyGlobal.map((item, index) => {
            return (
              <div key={index} className="rounded-2xl px-7 py-5 text-center">
                <div className="flex justify-center">
                  <video className="h-60" autoPlay muted loop playsInline>
                    <source src={item.video} type="video/mp4"></source>
                  </video>
                </div>
                <p className="font-bold mt-3 text-2xl">{item.title}</p>
                <p className="text-gray-500 mt-4 ">{item.description}</p>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center text-white mt-7 ">
          <button className="bg-orange-600 px-7 hover:underline cursor-pointer hover:bg-orange-700 py-3 rounded-full">
            JOIN US
          </button>
        </div>
      </section>

      <section className="bg-white py-16 px-6 mx-auto max-w-7xl">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-3xl font-extrabold text-black">
            Build Your Mobile Team
          </h2>
          <p className="mt-4 text-gray-500 max-w-4xl mx-auto text-xl">
            Hyqoo AI streamlines talent acquisition, reducing your cost-per-hire
            by up to 40%. This translates to faster project timelines and
            achieving your goals ahead of schedule. With Hyqoo AI, you'll have
            the perfect tech talent in place to fuel rapid development and
            deployment, propelling your business forward.
          </p>
        </div>

        {/* 6 cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:w-full mt-15 gap-7">
          {jobCards.map((item, index) => (
            <div key={index} className="flex justify-center">
              <div className="group lg:w-full lg:h-60  md:h-66 hover:shadow-2xl border-gray-300 rounded-2xl hover:border-orange-600 border-4 hover:cursor-pointer py-4 px-6 group bg-indigo-200 text-white text-lg font-semibold">
                <div className="flex gap-10 text-center">
                  <div>
                    <img
                      src={item.image}
                      className="h-20 rounded-full border-4 border-gray-300 group-hover:border-orange-600"
                    ></img>
                  </div>
                  <div>
                    <p>{item.name}</p>
                    <p>{item.country}</p>
                    <p>{item.role}</p>
                  </div>
                </div>
                <div>
                  {item.subRole.map((rol, ind) => (
                    <div className="text-center flex flex-wrap justify-around mt-5 ">
                      <p className="border bg-white text-indigo-400 rounded-full px-4 py-2 text-sm">
                        {rol.role1}
                      </p>
                      <p className="border bg-white text-indigo-400 rounded-full px-4 py-2 text-sm">
                        {rol.role2}
                      </p>
                      <p className="border bg-white text-indigo-400 rounded-full px-4 py-2 text-sm mt-3 mx-auto">
                        {rol.role3}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center text-white mt-7 ">
          <button className="bg-orange-600 px-7 hover:underline cursor-pointer hover:bg-orange-700 py-3 rounded-full mt-5">
            Get Started
          </button>
        </div>
      </section>

      <section>
        <div className=" ">
          <div className="flex justify-center ">
            <img src={LineImage} className="w-[20%]" />
          </div>
          <p className="text-center text-3xl font-extrabold mt-10">
            Hire Faster. Innovate Faster.
          </p>
          <p className="text-xl text-center mt-5 text-gray-600 mx-auto max-w-5xl">
            Hyqoo AI streamlines the entire process, moving seamlessly from
            precise skill matching to interviews and onboarding. The moment your
            request enters the system, our intelligent algorithms spring into
            action, identifying the ideal talent with laser focus.
          </p>
          <p className="text-xl text-center mt-5 text-gray-600 mx-auto max-w-5xl">
            Spend less time searching and more time innovating with Hyqoo AI.
            Quickly assemble your ideal team with the best global talent.
          </p>
        </div>
        <div className="flex mt-10 mx-auto w-[93%]">
          {/* {left} */}
          <div className="lg:w-1/2 ">
            <div className="mt-15 flex lg:flex-col gap-15 border-l-4 text-center lg:text-left border-orange-600">
              <div className="py-8 h-90">
                <div className="ml-7">
                  <div className="flex gap-4">
                    <p className="bg-red-200 text-orange-600 font-semibold px-2 rounded-full flex items-center text-sm">
                      24 hours
                    </p>
                    <p className="text-2xl font-extrabold">
                      Requirements Discovery
                    </p>
                  </div>
                  <p className="text-md text-gray-600 mt-3">
                    We use AI matching to find open opportunities best suited to
                    your skills.
                  </p>
                </div>
                <div className="ml-7 mt-10">
                  <div className="flex gap-4">
                    <p className="bg-red-200 text-orange-600 font-semibold px-2 rounded-full flex items-center text-sm">
                      48 hours
                    </p>
                    <p className="text-2xl font-extrabold">
                      Opportunity Mapping
                    </p>
                  </div>
                  <p className="text-md text-gray-600 mt-3">
                    We use AI matching to find open opportunities best suited to
                    your skills.
                  </p>
                </div>
                <div className="ml-7 mt-10">
                  <div className="flex gap-4">
                    <p className="bg-red-200 text-orange-600 font-semibold px-2 rounded-full flex items-center text-sm">
                      72 hours
                    </p>
                    <p className="text-2xl font-extrabold">Team Evaluation</p>
                  </div>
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

      <section className="bg-white py-16 px-6 ">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-3xl font-extrabold text-black">
            We’re trusted by some of the best
          </h2>

          <div className="flex justify-between mt-18 flex-wrap">
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/16_ACD.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/5_viacom.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/13_redhat.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/10_sunchemical.webp" />
            <img src="https://hyqoo.b-cdn.net/WebsiteAssets/15_hyatt.webp" />
          </div>

          <div className="mt-15">
            <div className="flex justify-center ">
              <img src={LineImage} className="w-[20%]" />
            </div>
            <p className="text-center text-3xl font-extrabold mt-10">
              What Our Clients Are Saying
            </p>
            <p className="text-xl text-center mt-5 text-gray-600 mx-auto max-w-5xl">
              Case studies from some of our amazing customers who are building
              faster.
            </p>
          </div>

          {/* {caseStudies} */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-15 gap-12 mx-auto max-w-8xl ">
            {caseStudies.map((item, index) => {
              return (
                <div
                  key={index}
                  className="border rounded-xl border-gray-300 hover:shadow-2xl hover:border-orange-600"
                >
                  <img
                    className="object-fit w-full h-50 rounded-lg"
                    src={item.image}
                  />
                  <div className="px-4">
                    <p className="text-left text-xl font-bold mt-5">
                      {item.title}
                    </p>
                    <p className="text-left text-lg mt-8 pb-4 ">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <div className="bg-red-100 mx-auto max-w-5xl rounded-xl mt-15 border border-red-300 py-20">
              <p className="text-5xl font-extrabold text-center ">
                Stop Searching, Start Building.
              </p>
              <div className="text-center">
                <button className="border border-orange-600 bg-orange-600 text-white px-5 py-3 rounded-full cursor-pointer hover:bg-orange-700 mt-10">
                  Hire Hyqoo Experts
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyHyqoo;

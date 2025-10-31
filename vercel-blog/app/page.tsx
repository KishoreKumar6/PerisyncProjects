import Image from "next/image";
import Link from "next/link";
import { Wifi, CircleCheck, Search } from "lucide-react";

export default function Home() {
  const data = [
    {
      icon: "https://www.freeiconspng.com/uploads/black-triangle-png-27.png",
      title: "You can just ship agents",
      name: "dan fein",
      link: "/blog/you-can-just-ship-agents",
      desc: "Building agents should feel like shaping an idea rather than fighting a maze of code or infrastructure. And we've seen this story before. A decade ago, the web moved from hand‑rolled routing and homegrown build scripts to opinionated frameworks and a platform that understood what developers were trying to do. Velocity went up, quality followed, and a generation of products appeared as if overnight. ",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
    },
    {
      icon: "https://static.vecteezy.com/system/resources/previews/010/451/486/large_2x/checkmark-icon-logo-template-free-vector.jpg",
      name: "Pranay, Dan and 3 others",
      link: "/blog/introducing-workflow",
      title: "Built-in durability: Introducing Workflow Development Kit",
      desc: "Building agents should feel like shaping an idea rather than fighting a maze of code or infrastructure. And we've seen this story before. A decade ago, the web moved from hand‑rolled routing and homegrown build scripts to opinionated frameworks and a platform that understood what developers were trying to do.",
      image:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?cs=srgb&dl=pexels-vinicius-wiesehofer-289347-1130626.jpg&fm=jpg",
    },
    {
      icon: "https://www.pinclipart.com/picdir/big/8-88651_shipping-box-delivery-svg-png-icon-free-download.png",
      title: "Zero-config backends on Vercel AI Cloud",
      name: "Marcos and Dan",
      link: "/blog/zero-config-backends-on-vercel-ai-cloud",
      desc: "Building agents should feel like shaping an idea rather than fighting a maze of code or infrastructure. And we've seen this story before. A decade ago, the web moved from hand‑rolled routing and homegrown build scripts to opinionated frameworks and a platform that understood what developers were trying to do. Velocity went up, quality followed, and a generation of products appeared as if overnight.",
      image:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?cs=srgb&dl=pexels-vinicius-wiesehofer-289347-1130626.jpg&fm=jpg",
    },
  ];

  const news = [
    // { latest: "Latest news" },
    // { latest: "" },
    // { latest: "" },

    {
      category: "General",
      date: "Oct 28",
      title:
        "Vercel achieves TISAX AL2 compliance to serve automotive partners",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Kacee Taylor",
    },
    {
      category: "Engineering",
      date: "Oct 30",
      title: "You can just ship agents",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Tom, Javi and 3 other",
    },
    {
      category: "General",
      date: "Oct 28",
      title: "Vercel Ships AI 2025 recap",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Jeanne Grosser",
    },
    {
      category: "Engineering",
      date: "Oct 30",
      title: "You can just ship agents",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Tom, Javi and 3 other",
    },
    {
      category: "Engineering",
      date: "Oct 30",
      title: "You can just ship agents",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Tom, Javi and 3 other",
    },
    {
      category: "General",
      date: "Oct 28",
      title: "Vercel Ships AI 2025 recap",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Jeanne Grosser",
    },
    {
      category: "General",
      date: "Oct 28",
      title:
        "Vercel achieves TISAX AL2 compliance to serve automotive partners",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Kacee Taylor",
    },
    {
      category: "Engineering",
      date: "Oct 30",
      title: "You can just ship agents",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Tom, Javi and 3 other",
    },
    {
      category: "General",
      date: "Oct 28",
      title: "Vercel Ships AI 2025 recap",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Jeanne Grosser",
    },
    {
      category: "Engineering",
      date: "Oct 30",
      title: "You can just ship agents",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Tom, Javi and 3 other",
    },
    {
      category: "Engineering",
      date: "Oct 30",
      title: "You can just ship agents",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Tom, Javi and 3 other",
    },
    {
      category: "General",
      date: "Oct 28",
      title: "Vercel Ships AI 2025 recap",
      desc: "We’re proud to share that Vercel has successfully completed its assessment for the Trusted Information Security",
      image:
        "https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg",
      name: "Jeanne Grosser",
    },
  ];

  const footer = [
    {
      title: "Products",
      desc: [
        { name: "AI" },
        { name: "Enterprise" },
        { name: "Fluid Compute" },
        { name: "Next.js" },
        { name: "Observability" },
        { name: "Previews" },
        { name: "Rendering" },
        { name: "Security" },
        { name: "Turbo" },
        { name: "Turbo" },
        { name: "Turbo" },
      ],
    },
    {
      title: "Resources",
      desc: [
        { name: "Community" },
        { name: "Enterprise" },
        { name: "Fluid Compute" },
        { name: "Next.js" },
        { name: "Observability" },
        { name: "Previews" },
        { name: "Rendering" },
        { name: "Security" },
        { name: "Turbo" },
        { name: "Turbo" },
        { name: "Turbo" },
        { name: "Security" },
      ],
    },
    {
      title: "Company",
      desc: [
        { name: "About" },
        { name: "Enterprise" },
        { name: "Fluid Compute" },
        { name: "Next.js" },
        { name: "Observability" },
        { name: "Previews" },
        { name: "Rendering" },
        { name: "Security" },
        { name: "Turbo" },
        { name: "Turbo" },
        { name: "Turbo" },
      ],
    },
    {
      title: "Social",
      desc: [
        { name: "GitHub" },
        { name: "Enterprise" },
        { name: "Fluid Compute" },
        { name: "Next.js" },
      ],
    },
  ];
  return (
    <div className="min-h-screen pt-10 lg:pt-23 lg:w-[1000px] 2xl:w-[1080px] px-3 sm:px-5 bg-zinc-50 mx-auto ">
      <div className="flex justify-between">
        <div className="lg:hidden border rounded-3xl px-0.5 py-0.5">
          <button className="text-sm lg:hidden shrink-0 lg:mt-2 border border-black rounded-3xl text-white bg-black px-3 w-29 py-2 hover:cursor-pointer">
            All Posts
          </button>
        </div>
        <div className="lg:flex gap-2 hidden">
          <button className="text-sm shrink-0 border rounded-3xl text-white bg-black px-3 py-2 hover:cursor-pointer">
            All Posts
          </button>
          <button className="hover:bg-gray-200  text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            Engineering
          </button>
          <button className="hover:bg-gray-200 text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            Community
          </button>
          <button className="hover:bg-gray-200 shrink-0 text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            Company News
          </button>
          <button className="hover:bg-gray-200 text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            Customers
          </button>
          <button className="hover:bg-gray-200 text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            v0
          </button>
          <button className="hover:bg-gray-200 text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            Changelog
          </button>
          <button className="hover:bg-gray-200 text-sm rounded-3xl px-3 py-1 hover:cursor-pointer">
            Press
          </button>
        </div>
        <div className="flex gap-3 items-center">
          <input
            className="border border-gray-200 hidden sm:block rounded-4xl px-3 py-2 text-sm w-45"
            placeholder="Search Post"
          />
          <div className="sm:hidden block border border-gray-300 rounded-full px-1 hover:bg-gray-100 hover:cursor-pointer py-1">
            {" "}
            <Search className="text-gray-500" />
          </div>
          <div className="px-2 py-2 border border-gray-300 rounded-full hover:cursor-pointer hover:bg-gray-100">
            <Wifi size={19} className="text-gray-600" />
          </div>
        </div>
      </div>

      <div className="mt-7">
        <div className="lg:grid grid-cols-3 w-full border border-gray-200">
          {data.map((item, i) => (
            <Link
              href={item.link}
              key={i}
              className="border-b lg:border-b-0 lg:border-r last:border-none relative w-full border-gray-200 sm:px-10 sm:py-10 px-3 py-3 lg:px-10 lg:py-10 hover:bg-white transition-all duration-200 md:min-h-[321px] flex flex-col justify-between"
            >
              <div className="">
                <img src={item.icon} className="w-17" />
                <div className="text-xl md:text-3xl font-bold mt-5 sm:mt-15">
                  {item.title}
                </div>
                <div className="mt-5 line-clamp-3 lg:line-clamp-7 text-gray-500 text-sm mb-4 lg:mb-10">
                  {item.desc}
                </div>
              </div>
              <div className="sm:mt-4 flex lg:absolute bottom-9 gap-5 mb-2 sm:mb-0">
                <img src={item.image} className="w-5 h-5 rounded-full" />
                <p className="text-sm text-gray-500">{item.name}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="border-r border-l text-2xl sm:text-4xl font-bold border-gray-200 sm:py-20 px-3 pt-20 pb-5 sm:pb-2 sm:px-10">
          Latest news.
        </div>
        <div className="border-l border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item, i) => (
            <Link
              href=""
              key={i}
              className="border-r group border-gray-200 px-3 py-3 sm:px-10 sm:py-10"
            >
              {/* <div className="text-3xl font-bold">{item.latest}</div> */}
              <div className="flex text-sm justify-between text-gray-500">
                {" "}
                <div className="text-gray-500">{item.category}</div>
                <div>{item.date}</div>
              </div>

              <div className="mt-3 font-semibold sm:text-xl">{item.title}</div>
              <div className="text-gray-500 mt-5 text-sm group-hover:text-black transition-all duration-200">
                {item.desc}
              </div>
              <div className="flex gap-5 text-sm items-center text-gray-500 mt-7">
                <img src={item.image} className="w-5 rounded-full h-5" />
                <div>{item.name}</div>
              </div>
            </Link>
          ))}
        </div>
        <div className="border-r border-l border-gray-200">
          <div className=" w-[70%] mx-auto py-5 sm:py-20">
            <button className="bg-white text-sm border shadow py-2 w-full hover:cursor-pointer border-gray-300 rounded-3xl hover:bg-gray-50">
              Show more posts
            </button>
          </div>
        </div>
        <div className="px-10 py-10 border border-gray-200">
          <div className="lg:flex justify-between gap-5 text-center">
            <div>
              <p className="text-2xl">
                <span className="font-bold text-xl">Ready to Deploy? </span>
                <span className="font-bold text-xl text-gray-500">
                  Start building with a free account. <br></br>Speak to an
                  expert for your <span className="text-blue-600">Pro</span> or
                  <span className="text-violet-600"> Enterprise</span> needs.
                </span>
              </p>
              <button className="text-white bg-black px-3 py-2 hover:cursor-pointer rounded-4xl mt-5">
                Start Deploying
              </button>
              <button className="border border-gray-300 ml-5 bg-white px-3 py-2 hover:cursor-pointer rounded-4xl mt-5">
                Talk to an Expert
              </button>
            </div>
            <div className="lg:w-60 sm:w-[50%] mx-auto lg:mx-0 mt-20 lg:mt-0 text-center">
              <div>
                <span className="font-semibold">
                  Explore Vercel Enterprise{" "}
                </span>
                with an interactive product tour, trial or a personalized demo.
              </div>
              <button className="border border-gray-300 ml-5 bg-white px-3 py-2 hover:cursor-pointer rounded-4xl mt-5">
                Explore Enterprise
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* {footer} */}

      <div className="grid grid-cols-2 md:grid-cols-4 pt-15 text-sm">
        {footer.map((item, i) => (
          <div key={i} className="">
            <div className="mt-7 md:mt-0 font-semibold">{item.title}</div>
            <div className="mt-5">
              {item.desc.map((des, i) => (
                <div>
                  <div className="text-gray-500 mb-3">{des.name}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-3 pb-20 hover:bg-gray-200 mt-3 hover:cursor-pointer rounded-md px-3 py-1 w-fit">
        <div className="w-2 h-2 mt-1.5 bg-blue-500 rounded-full"></div>
        <div>
          {" "}
          <button className="text-blue-500">All systems normal</button>
        </div>
      </div>
    </div>
  );
}

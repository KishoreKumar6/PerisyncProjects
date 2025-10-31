"use client";
import { useRouter } from "next/navigation";
import React from "react";

const ship = () => {
  const router = useRouter();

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
    <div className="pt-10 md:pt-20 px-3">
      <div className="min-h-screen lg:w-[1000px] mx-auto 2xl:w-[1100px] border border-gray-200">
        <div className="mx-auto text-center px-3 pt-10 md:pt-20 pb-20">
          <label
            className="hover:underline  hover:cursor-pointer"
            onClick={() => router.push("/")}
          >
            ← Blog
          </label>
          <div className="text-2xl md:text-5xl font-bold mt-6 md:mt-10">
            You can just ship agents
          </div>
          <div className="flex justify-center gap-5 mt-6 md:mt-10">
            <img
              src="https://cdn.pixabay.com/photo/2017/10/18/21/36/portrait-2865605_1280.jpg"
              className="w-5 h-5 rounded-full"
            />
            <p className="text-sm">Dan fein Product</p>
          </div>
          <div className="flex text-gray-500 justify-between px-3 md:px-40 mt-20">
            <p>6 min read</p>
            <p>Oct 23, 2025</p>
          </div>
          <div className="px-5 md:px-40 mt-5 text-left">
            <p className="">
              Building agents should feel like shaping an idea rather than
              fighting a maze of code or infrastructure.
            </p>
            <p className="mt-7">
              And we've seen this story before. A decade ago, the web moved from
              hand‑rolled routing and homegrown build scripts to opinionated
              frameworks and a platform that understood what developers were
              trying to do. Velocity went up, quality followed, and a generation
              of products appeared as if overnight.
            </p>
            <p className="mt-7">
              AI is following the same arc, but the stakes and surface area are
              larger because what you build is no longer a set of pages. It is a
              system that intelligently reasons, plans, and acts.
            </p>
            <p className="mt-7">
              Built on the foundations of Framework-defined Infrastructure,
              Vercel AI Cloud provides the tooling, infrastructure primitives,
              developer experience, and platform to bypass the complexity. You
              focus entirely on what you're building, with confidence in what's
              powering it under the hood.
            </p>
            <p className="text-3xl font-bold mt-20">
              From single model calls to real workflows
            </p>
            <div className="mt-20">
              <img src="https://vercel.com/vc-ap-vercel-marketing/_next/image?url=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Fcontentful%2Fimage%2Fe5382hct74si%2F74OhlgaI44OBKBcVHS2afI%2Fa5d5c5dbe10fba90065ad5eb5747448f%2FShipeAI25_1-blog-just-ship-agents-light-desktop.png&w=1920&q=75" />
            </div>
            <p className="mt-7">
              Building agents should feel like shaping an idea rather than
              fighting a maze of code or infrastructure.
            </p>
            <p className="mt-7">
              And we've seen this story before. A decade ago, the web moved from
              hand‑rolled routing and homegrown build scripts to opinionated
              frameworks and a platform that understood what developers were
              trying to do. Velocity went up, quality followed, and a generation
              of products appeared as if overnight.
            </p>
            <p className="mt-7">
              AI is following the same arc, but the stakes and surface area are
              larger because what you build is no longer a set of pages. It is a
              system that intelligently reasons, plans, and acts.
            </p>
            <p className="mt-7">
              Built on the foundations of Framework-defined Infrastructure,
              Vercel AI Cloud provides the tooling, infrastructure primitives,
              developer experience, and platform to bypass the complexity. You
              focus entirely on what you're building, with confidence in what's
              powering it under the hood.
            </p>
            <p className="text-3xl font-bold mt-20">
              The platform that runs it in production
            </p>
            <div className="mt-20">
              <img src="https://vercel.com/vc-ap-vercel-marketing/_next/image?url=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Fcontentful%2Fimage%2Fe5382hct74si%2F71hnP2ckZUAQrrTI086KDu%2Fae49762ac52126b18d0740a50d8f34ca%2FShipeAI25_3-blog-dark.png&w=1920&q=75" />
            </div>
            <p className="mt-7">
              Agents need a home that treats reliability and cost as first-class
              concerns.
            </p>
            <p className="mt-7">
              The Vercel AI Cloud is that home, bringing together model routing,
              elastic compute, isolated execution, and workflow durability. Each
              piece is simple yet powerful on its own, and together they remove
              the usual tradeoff between speed, safety, and confidence.
            </p>
            <ul className="list-disc pl-5 mt-7">
              <li>
                AI Gateway gives you one key for many models and providers, with
                automatic failover and clear visibility into latency and usage
              </li>
              <li className="mt-5">
                Fluid compute scales up quickly when your agent is thinking,
                then scales to zero when it waits for a response, so you only
                pay for active CPU time
              </li>
              <li className="mt-5">
                Sandbox executes generated or untrusted code in microVMs that
                are fast to start and safe to run
              </li>
              <li className="mt-5">
                Fluid compute scales up quickly when your agent is thinking,
                then scales to zero when it waits for a response, so you only
                pay for active CPU time
              </li>
            </ul>
          </div>
          <div className="px-3 md:px-40 mt-5 text-left">
            <p className="text-3xl font-bold mt-20">
              What to build: productivity that compounds
            </p>
            <p className="mt-7">
              Building agents should feel like shaping an idea rather than
              fighting a maze of code or infrastructure.
            </p>
            <p className="mt-7">
              And we've seen this story before. A decade ago, the web moved from
              hand‑rolled routing and homegrown build scripts to opinionated
              frameworks and a platform that understood what developers were
              trying to do. Velocity went up, quality followed, and a generation
              of products appeared as if overnight.
            </p>
            <p className="mt-7">
              AI is following the same arc, but the stakes and surface area are
              larger because what you build is no longer a set of pages. It is a
              system that intelligently reasons, plans, and acts.
            </p>
            <p className="mt-7">
              Built on the foundations of Framework-defined Infrastructure,
              Vercel AI Cloud provides the tooling, infrastructure primitives,
              developer experience, and platform to bypass the complexity. You
              focus entirely on what you're building, with confidence in what's
              powering it under the hood.
            </p>
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="mt-15 w-full rounded-lg"
            >
              <source
                src="https://assets.vercel.com/video/upload/vc_auto/contentful/video/e5382hct74si/31fMcxSGmaJJvrnHUkhuOQ/db20b650008e7a23c0d49a3818f2502d/SUPPORT_AGENT__5_.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            <p className="mt-7">
              Built on the foundations of Framework-defined Infrastructure,
              Vercel AI Cloud provides the tooling, infrastructure primitives,
              developer experience, and platform to bypass the complexity. You
              focus entirely on what you're building, with confidence in what's
              powering it under the hood.
            </p>
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="mt-15 w-full rounded-lg"
            >
              <source
                src="https://assets.vercel.com/video/upload/vc_auto/contentful/video/e5382hct74si/31fMcxSGmaJJvrnHUkhuOQ/db20b650008e7a23c0d49a3818f2502d/SUPPORT_AGENT__5_.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            <p className="mt-7">
              Built on the foundations of Framework-defined Infrastructure,
              Vercel AI Cloud provides the tooling, infrastructure primitives,
              developer experience, and platform to bypass the complexity. You
              focus entirely on what you're building, with confidence in what's
              powering it under the hood.
            </p>
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="mt-15 w-full rounded-lg"
            >
              <source
                src="https://assets.vercel.com/video/upload/vc_auto/contentful/video/e5382hct74si/31fMcxSGmaJJvrnHUkhuOQ/db20b650008e7a23c0d49a3818f2502d/SUPPORT_AGENT__5_.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            <p className="text-3xl font-bold mt-20">
              From single model calls to real workflows
            </p>
            <div className="mt-20">
              <img src="https://vercel.com/vc-ap-vercel-marketing/_next/image?url=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Fcontentful%2Fimage%2Fe5382hct74si%2F74OhlgaI44OBKBcVHS2afI%2Fa5d5c5dbe10fba90065ad5eb5747448f%2FShipeAI25_1-blog-just-ship-agents-light-desktop.png&w=1920&q=75" />
            </div>
            <p className="mt-7">
              Building agents should feel like shaping an idea rather than
              fighting a maze of code or infrastructure.
            </p>
            <p className="mt-7">
              And we've seen this story before. A decade ago, the web moved from
              hand‑rolled routing and homegrown build scripts to opinionated
              frameworks and a platform that understood what developers were
              trying to do. Velocity went up, quality followed, and a generation
              of products appeared as if overnight.
            </p>
            <p className="mt-7">
              AI is following the same arc, but the stakes and surface area are
              larger because what you build is no longer a set of pages. It is a
              system that intelligently reasons, plans, and acts.
            </p>
            <p className="mt-7">
              Built on the foundations of Framework-defined Infrastructure,
              Vercel AI Cloud provides the tooling, infrastructure primitives,
              developer experience, and platform to bypass the complexity. You
              focus entirely on what you're building, with confidence in what's
              powering it under the hood.
            </p>
            <p className="text-3xl font-bold mt-20">
              The platform that runs it in production
            </p>
            <div className="mt-20">
              <img src="https://vercel.com/vc-ap-vercel-marketing/_next/image?url=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Fcontentful%2Fimage%2Fe5382hct74si%2F71hnP2ckZUAQrrTI086KDu%2Fae49762ac52126b18d0740a50d8f34ca%2FShipeAI25_3-blog-dark.png&w=1920&q=75" />
            </div>
            <p className="mt-7">
              Agents need a home that treats reliability and cost as first-class
              concerns.
            </p>
            <p className="mt-7">
              The Vercel AI Cloud is that home, bringing together model routing,
              elastic compute, isolated execution, and workflow durability. Each
              piece is simple yet powerful on its own, and together they remove
              the usual tradeoff between speed, safety, and confidence.
            </p>
            <p className="text-3xl font-bold mt-20">The next era</p>
            <p className="mt-7">
              Agents will become part of every product the way frontends did.
              The teams that benefit first will be the ones who pair fast
              iteration with a platform that keeps promises about correctness,
              security, and total cost. The combination of AI SDK and Vercel AI
              Cloud gives you that platform. It is a simple surface for complex
              work, and it is ready when you are.
            </p>
            <p className="mt-7">
              If you are ready to explore what an agent could do for your team,
              start with a template, adapt it to your workflow, and deploy it on
              the same infrastructure that serves your customers every day. When
              you are ready to go deeper, the marketplace, the SDK, and the
              cloud will meet you where you are and scale with you as you grow.
            </p>
          </div>
        </div>

        <div className="px-10 py-10 border-t border-gray-200">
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
      <div className=" lg:w-[1000px] mx-auto 2xl:w-[1100px] ">
        <div className="grid grid-cols-2 md:grid-cols-4 pt-15 text-sm ">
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
    </div>
  );
};

export default ship;

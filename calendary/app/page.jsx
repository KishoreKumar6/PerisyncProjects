import Image from "next/image";
import Calendary from "../public/assets/calendary.png";
import BlueYellow from "../public/assets/blueyellow.png";
import AppStore from "../public/assets/AppStore.png";
import header1 from "../public/assets/header1.png";
import header2 from "../public/assets/header2.png";
import header3 from "../public/assets/header3.png";
import header4 from "../public/assets/header4.png";
import section2first from "../public/assets/section2first.png";
import section2sec from "../public/assets/section2sec.png";
import section2four from "../public/assets/section2four.png";
import section3third from "../public/assets/section3third.png";
import section2five from "../public/assets/section2five.png";
import section2six from "../public/assets/section2six.png";
import section2seven from "../public/assets/section2seven.png";
import section4first from "../public/assets/section4first.png";
import section4sec from "../public/assets/section4sec.png";
import section4third from "../public/assets/section4third.png";
import section3side from "../public/assets/section3side.png";
import section3leftside from "../public/assets/section3leftside.png";
import ratings from "../public/assets/ratings.png";
import icon1 from "../public/assets/icon1.png";
import world from "../public/assets/world.png";
import side1 from "../public/assets/side1.png";
import side2 from "../public/assets/side2.png";
import phone from "../public/assets/phone.png";
import question1 from "../public/assets/question1.png";
import question2 from "../public/assets/question2.png";
import question3 from "../public/assets/question3.png";
import header1small from "../public/assets/header1small.png";

export default function Home() {
  const calender = [
    {
      title: "Calender View",
      desc: "Many desktop publishing packages and web page editors now use for them.",
      icon: icon1,
    },
    {
      title: "Visually Organized",
      desc: "Many desktop publishing packages and web page editors now use for them.",
      icon: icon1,
    },
    {
      title: "Board Notifications",
      desc: "Many desktop publishing packages and web page editors now use for them.",
      icon: icon1,
    },
    {
      title: "Templates",
      desc: "Many desktop publishing packages and web page editors now use for them.",
      icon: icon1,
    },
    {
      title: "Automations",
      desc: "Many desktop publishing packages and web page editors now use for them.",
      icon: icon1,
    },
    {
      title: "Imports / Exports",
      desc: "Many desktop publishing packages and web page editors now use for them.",
      icon: icon1,
    },
  ];

  const job = [
    "Work",
    "Personal",
    "Education",
    "Management",
    "Marketing & Sales",
    "Customer Support",
  ];

  const account = [
    {
      title: "Accounting Tasks",
      desc: "Create a system to keep your books, receipts, and invoices organized.",
      icon: section4first,
    },
    {
      title: "Business Travel Packing",
      desc: "Create a system to keep your books, receipts, and invoices organized.",
      icon: section4sec,
    },
    {
      title: "Client Management",
      desc: "Create a system to keep your books, receipts, and invoices organized.",
      icon: section4third,
    },
    {
      title: "Deep Work",
      desc: "Create a system to keep your books, receipts, and invoices organized.",
      icon: section4first,
    },
  ];
  
  return (
    <div className="mx-auto px-3 py-3">
      <section>
        <div className="flex justify-between">
          {/* {left} */}
          <div className="w-full lg:w-1/2 px-30 mx-auto">
            <div>
              <Image src={Calendary} className="w-120" />
            </div>
            <div className="mt-30">
              <p className="text-8xl font-bold">
                Simplified{" "}
                <span className="bg-orange-100 leading-snug">Productivity</span>{" "}
                App for All.
              </p>
              <p className="text-3xl mt-10 leading-snug">
                Calendary Is Hub For Managing Productivity <br></br>Tasks
                Professionaly And Efficiently
              </p>
              <div>
                <Image src={AppStore} className="w-130 mt-10" />
              </div>
              <p className="text-gray-500 mt-10 text-2xl">
                Already using Calendary?{" "}
                <span className="text-violet-500">Sign In</span>
              </p>
              <div>
                <Image src={ratings} className="mt-10 w-150" />
              </div>
            </div>
          </div>

          {/* {right} */}
          <div className="relative">
            <div className="-z-1">
              <Image src={BlueYellow} className="w-350" alt="blueyellow" />
            </div>
            <div className="absolute right-20 top-10 text-white font-bold flex gap-7 text-2xl">
              <div className="cursor-pointer transition-all duration-300 hover:bg-white hover:text-black h-fit w-fit rounded-full px-3 py-2">
                Home
              </div>
              <div className="cursor-pointer transition-all duration-300 font-medium hover:bg-white hover:text-black h-fit w-fit rounded-full px-3 py-2">
                About Us
              </div>
              <div className="cursor-pointer transition-all duration-300 font-medium  hover:bg-white hover:text-black h-fit w-fit rounded-full px-3 py-2">
                Pricing
              </div>
              <div className="cursor-pointer transition-all duration-300 font-medium  hover:bg-white hover:text-black h-fit w-fit rounded-full px-3 py-2">
                Features
              </div>
              <button className="text-violet-500 transition-all duration-300 text-xl bg-white w-50 hover:bg-gray-100 hover:cursor-pointer py-5 -translate-y-2 rounded-full">
                Sign In
              </button>
            </div>
            <div className="absolute top-27 left-40 flex">
              <Image src={header1} alt="header1" className="w-140" />
              <Image src={header1small} className="w-30 h-30 mt-20" />
            </div>
            <div className="absolute bottom-110 flex right-0">
              <Image src={header1small} className="w-30 h-30 mt-20" />
              <Image src={header2} alt="header1" className="w-150" />
            </div>
            <div className="absolute bottom-76 flex left-40">
              <Image src={header3} alt="header1" className="w-150" />
              <Image src={header1small} className="w-30 h-30 mt-10" />
            </div>
            <div className="absolute bottom-29 flex right-0">
              <Image src={header1small} className="w-30 h-30 mt-20" />
              <Image src={header4} alt="header1" className="w-150" />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-center">
          <Image src={section2first} className="w-110" />
        </div>
        <div className="flex justify-center">
          <Image src={section2sec} className="w-full mt-7" />
        </div>
        <div className="flex justify-center">
          <Image src={section3third} className="px-30 mt-7 " />
        </div>
        <div className="flex justify-center mt-30">
          <Image src={section2four} className="px-30 mt-7 " />
        </div>
        <div className="flex justify-center mt-30">
          <Image src={section2five} className="px-30 mt-7 " />
        </div>
        <div className="flex justify-center mt-30">
          <Image src={section2six} className="px-30 mt-7 " />
        </div>
        <div className="flex justify-center mt-30">
          <Image src={section2seven} className="px-30 mt-7 " />
        </div>
      </section>

      <section className="mt-30 relative">
        <div className="">
          <Image
            src={section3side}
            className="absolute -top-40 w-200 right-0 -z-1"
          />
        </div>
        <div>
          <p className="text-6xl font-bold max-w-7xl text-center mx-auto">
            Calendary <span className="bg-orange-100">Features</span> Fit Every{" "}
            <br></br>
            Aspect Of Your Life
          </p>
          <div className="grid grid-cols-3 gap-8 px-20 mt-12">
            {calender.map((item, i) => (
              <div
                key={i}
                className="shadow-sm hover:border-blue-600 border border-gray-50 hover:text-blue-600 flex gap-5 px-8 py-10 rounded-4xl"
              >
                <div>
                  <Image src={item.icon} className="w-20" />
                </div>
                <div>
                  <div className="text-4xl font-bold">{item.title}</div>
                  <div className="text-xl mt-3 text-gray-400">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-80 relative group">
        <div>
          <Image
            src={section3leftside}
            className="absolute -top-40 w-200 -z-1 left-0 "
          />
        </div>
        <div>
          <p className="text-6xl font-bold max-w-4xl text-center mx-auto leading-snug">
            Calendary's Support Every Aspect Of Your {""}
            <span className="bg-orange-100">Daily Life</span>
          </p>
          <div className="grid grid-cols-6 gap-8 px-20 mt-12">
            {job.map((item, i) => (
              <div
                key={i}
                className="shadow-xl border-2 border-gray-50 hover:border-blue-600 flex gap-5 justify-center px-4 py-10 rounded-3xl group-hover:text-blue-600 font-bold hover:cursor-pointer"
              >
                <button className="text-2xl text-gray-500 hover:cursor-pointer hover:text-blue-600">
                  {item}
                </button>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-8 px-20 mt-15">
            {account.map((item, i) => (
              <div
                key={i}
                className="shadow-xl border-2 border-gray-50 hover:border-blue-600 justify-center px-7 py-10 rounded-3xl hover:text-blue-600 text-center hover:cursor-pointer"
              >
                <div className="">
                  <Image src={item.icon} className="w-30 mx-auto" />
                </div>
                <div className="text-3xl font-bold mt-15">{item.title}</div>
                <div className="text-2xl text-gray-400 mt-4">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-10 flex justify-center">
          <button className="items-center flex gap-5 hover:text-violet-600 hover:cursor-pointer hover:underline justify-center text-2xl text-violet-500">
            See More Templates{" "}
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 7L14 12L10 17"
                  stroke="url(#paint0_linear_9_509)"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_9_509"
                    x1="10"
                    y1="7"
                    x2="16.8966"
                    y2="9.75862"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#6B73FF" />
                    <stop offset="1" stop-color="#000DFF" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </button>
        </div>
      </section>

      <section className="relative mt-36">
        <div className="px-30">
          <Image src={world} />
        </div>
        <div>
          <Image
            src={side2}
            className="absolute  w-150 h-250 bottom-0 right-0"
          />
        </div>
        <div className="">
          <Image src={side1} className="absolute w-150 h-250 bottom-0 left-0" />
        </div>
        <div className="text-center mt-10 bg-gray-50 pt-20">
          <p className="font-bold text-6xl">
            Download <span className="bg-orange-100">Calendary</span> For Free
          </p>
          <p className="text-3xl mt-7 leading-snug">
            Embrace the future of productivity by downloading Calendary now!
            Experience <br></br> A seamless way to manage your time and tasks
            effectively. Start using <br></br> Calendary today and transform how
            you work!
          </p>
          <div className="flex justify-center mt-15">
            <Image src={AppStore} className="w-140" />
          </div>
          <div className="flex justify-center mt-15">
            <Image src={phone} className="w-140" />
          </div>
        </div>
      </section>

      <section className="mt-20">
        <div className="flex justify-center">
          <p className="text-6xl font-bold">
            Freequently Asked <span className="bg-orange-100">Questions</span>
          </p>
        </div>
        <div>
          <Image src={question1} className="w-350 mx-auto mt-10" />
        </div>
        <div>
          <Image src={question2} className="w-350 mx-auto" />
        </div>
        <div>
          <Image src={question3} className="w-350 mx-auto" />
        </div>
        <div>
          <Image src={question1} className="w-350 mx-auto" />
        </div>
        <div>
          <Image src={question1} className="w-350 mx-auto" />
        </div>
        <div>
          <Image src={question1} className="w-350 mx-auto" />
        </div>
        <div>
          <Image src={question1} className="w-350 mx-auto" />
        </div>
      </section>
    </div>
  );
}

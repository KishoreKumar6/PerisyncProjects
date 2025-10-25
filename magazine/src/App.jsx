import React from "react";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Wifi,
  MessageSquare,
  MessageCircle,
  Search,
  MessageCircleMore,
} from "lucide-react";
import BetaRelease from "./pages/BetaRelease";
import BetaHighlights from "./pages/BetaHighlights";

const App = () => {
  const icons = [
    { icon: <Facebook size={18} /> },
    { icon: <Instagram size={18} /> },
    { icon: <Youtube size={18} /> },
    { icon: <Twitter size={18} /> },
    { icon: <Wifi size={18} /> },
    { icon: <MessageSquare size={18} /> },
    { icon: <MessageCircle size={18} /> },
    { icon: <Search size={18} /> },
    { icon: <MessageCircleMore size={18} /> },
  ];
  return (
    <div>
      <div className="w-full bg-[#dddddd] shadow-sm">
        <header className="px-8 lg:px-0 flex justify-between mx-auto max-w-6xl">
          <div className="flex justify-between">
            <img
              src="https://fedoramagazine.org/wp-content/themes/fedoramagazine-1.18/images/fmag-ribbon.png"
              className="h-22 absolute"
            />
          </div>
          <div className="flex gap-3 items-center py-3 invisible md:visible">
            {icons.map((ic) => (
              <div className="border px-2 py-2 border-gray-700 rounded-full hover:text-blue-500 hover:bg-white duration-300 transition-all hover:cursor-pointer">
                {ic.icon}
              </div>
            ))}
          </div>
        </header>
      </div>
      {/* {body} */}
      <div className="md:bg-gradient-to-r from-white  to-[#dddddd]">
        <div className="mx-auto max-w-6xl">
          <div className="md:flex lg:gap-5">
            {/* {left} */}
            <div className="md:w-2/3 bg-white px-8">
              <div className="flex gap-3 mt-5 md:hidden justify-end">
                {icons.map((ic) => (
                  <div className="border px-2 py-2 border-gray-700 rounded-full hover:text-blue-500 hover:bg-gray-100 duration-200 transition-all hover:cursor-pointer">
                    {ic.icon}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-[240%] font-extrabold border-b mt-5 md:mt-10 border-gray-300 py-2">
                  Announcing Fedora Linux 43 Beta
                </p>
                <p className="mt-4">
                  Posted by{" "}
                  <span className="text-cyan-500 hover:underline hover:cursor-pointer">
                    Aoife Moloney
                  </span>{" "}
                  on{" "}
                  <span className="text-cyan-500 hover:underline hover:cursor-pointer">
                    September 16, 2025
                  </span>
                </p>
              </div>
              <div>
                <img
                  src="https://fedoramagazine.org/wp-content/uploads/2025/09/fl43b-1024x433.jpg"
                  className="w-full rounded-lg mt-10"
                />
              </div>

              {/* {2nd section of body} */}
              <section className="flex mt-8 w-full gap-10">
                {/* {left} */}
                <div className="w-1/5 border-t-2 hidden sm:flex flex-col gap-4">
                  <div className="mt-2">
                    <p className="text-xs font-semibold"> RECENT POSTS</p>
                  </div>
                  <div className="w-34">
                    <img
                      src="https://fedoramagazine.org/wp-content/uploads/2025/09/Image_mode_n_Caddy-400x200.jpg"
                      className="rounded-md hover:cursor-pointer"
                    />
                    <a className="text-xs font-semibold hover:underline hover:cursor-pointer">
                      From Zero to Web Server: Building with Image mode for
                      Fedora Linux & Candy
                    </a>
                    <img
                      src="https://fedoramagazine.org/wp-content/uploads/2025/09/silverblue-F43-Beta-rebase-400x200.jpg"
                      className="rounded-md hover:cursor-pointer"
                    />
                    <a className="text-xs font-semibold hover:underline hover:cursor-pointer">
                      How to rebase to Fedora Silverblue 43 Beta
                    </a>
                    <img
                      src="https://fedoramagazine.org/wp-content/uploads/2025/07/FIDO_LUKS_sudo-400x200.jpg"
                      className="rounded-md hover:cursor-pointer"
                    />
                    <a className="text-xs font-semibold hover:underline hover:cursor-pointer">
                      Integrating a uTrust FIDO2 Security Key for Full Disk
                      Encryption, Login, and Sudo Access on Fedora 42
                    </a>
                  </div>
                </div>
                {/* {right} */}
                <div className="sm:w-3/4 w-full">
                  <div>
                    <p className="text-gray-700">
                      On Tuesday, 16 September 2025, it is our pleasure to
                      announce the availability of Fedora Linux 43 Beta! This
                      release comes packed with the latest version upgrades of
                      existing features, plus a few new ones too. As with every
                      beta release, this is your opportunity to test out the
                      upcoming Fedora Linux release and give some feedback to
                      help us fine tune F43 final. We hope you enjoy this latest
                      version of Fedora!
                    </p>
                  </div>
                  <div>
                    <BetaRelease />
                  </div>
                  <div>
                    <BetaHighlights />
                  </div>
                </div>
              </section>
            </div>
            {/* {right} */}
            <div className="md:w-1/3 mt-10 md:mt-0 py-5 md:py-0 md:bg-transparent bg-[#dddddd] px-8 lg:px-4">
              <div className="mt-15">
                <div className="relative bg-white">
                  <input
                    type="text"
                    placeholder="Search Fedora Magazine"
                    className="rounded-l-sm bg-white px-4 py-2"
                  />
                  <div className="bg-white rounded-r-sm border-l-1 border-gray-300 px-2 py-2 absolute bottom-0 right-0">
                    {" "}
                    <Search className="" />
                  </div>
                </div>
                <div className="border border-gray-300 mt-10 mb-10 mx-auto"></div>
                <div>
                  <img
                    src="https://fedoramagazine.org/wp-content/uploads/2025/04/F42_side_bar-472x200.jpg"
                    className="rounded-lg sm:w-full w-55 md:w-75 mx-auto"
                  />
                </div>
                <div className="px-5 mt-5">
                  <p>
                    <span className="text-cyan-500">
                      Fedora Linux 42 is available now
                    </span>
                    . Read the{" "}
                    <span className="text-cyan-500">
                      release announcement for all the details.
                    </span>
                  </p>
                </div>
                <div className="border border-gray-300 mt-10 mb-10 w-80 mx-auto"></div>
                <div className="mx-auto border-b-2 border-cyan-500 py-1">
                  <p className="font-semibold text-sm">
                    SUBSCRIBE TO FEDORA MAGAZINE VIA EMAIL
                  </p>
                </div>
                <div className="mx-auto mt-5">
                  <input
                    type="text"
                    className="border w-full border-gray-300 bg-white px-3"
                    placeholder="Email"
                  />
                </div>
                <div className="mx-auto">
                  <button className="mt-5 bg-gray-800 text-white px-4 py-3 rounded-full">
                    Subscribe
                  </button>
                </div>
                <div className="mx-auto text-gray-700">
                  <p>Join 10.4K other subscribers</p>
                </div>
                <div className="border border-gray-300 mt-10 mb-10 w-80 mx-auto"></div>
                <div className="mx-auto border-b-2 border-cyan-500 py-1">
                  <p className="font-semibold text-sm">
                    CONTRIBUTE TO THE MAGAZINE
                  </p>
                </div>
                <div className="mx-auto text-gray-700 py-5">
                  <p>Fedora Magazine is looking for contributors!</p>
                </div>
                <div className="mx-auto text-gray-700 py-5">
                  <p className="text-cyan-500 border-b py-4 hover:border-cyan-500 hover:cursor-pointer border-gray-300">
                    Propose a new article
                  </p>
                  <p className="text-cyan-500 border-b py-4 hover:border-cyan-500 hover:cursor-pointer border-gray-300">
                    Become a Writer
                  </p>

                  <p className="text-cyan-500 py-4 hover:border-cyan-500 hover:cursor-pointer border-gray-300">
                    Become an editor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* {footer} */}
      <div className="bg-black w-full mt-10 px-20">
        <p className="max-w-7xl mx-auto py-5 text-white text-sm">
          The opinions expressed on this website are those of each author, not
          of the author's employer or of Red Hat. Fedora Magazine aspires to
          publish all content under a Creative Commons license but may not be
          able to do so in all cases. You are responsible for ensuring that you
          have the necessary permission to reuse any work on this site. The
          Fedora logo is a trademark of Red Hat, Inc. Terms and Conditions
        </p>
      </div>
    </div>
  );
};

export default App;

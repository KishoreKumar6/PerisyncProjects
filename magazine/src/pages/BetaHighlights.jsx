import React from "react";

const BetaHighlights = () => {
  const sentence = [
    {
      Title: "F43 Beta Highlights",
      Title2: "Installer and desktop Improvements",
      sentenceTitle1: "Anaconda WebUI for Fedora Spins by default: ",
      sentenceWords1:
        "This creates a consistent and modern installation experience across all Fedora desktop variants. It brings us closer to eventually replacing the older GTK installer. This ensures all Fedora users can benefit from the same polished and user-friendly interface.",
      sentenceTitle2: "Switch Anaconda installer to DNF5: ",
      sentenceWords2:
        "This change provides better support and debugging for package-based applications within Anaconda. It is a bigger step towards the eventual deprecation or removal of DNF4, which is now in maintenance mode.",
      sentenceTitle3: "Enable auto-updates by default in Fedora Kinoite: ",
      sentenceWords3:
        "This change ensures that users are consistently running a system with the latest bug fixes and features after a simple reboot. Updates are applied automatically in the background.",
      sentenceTitle4: "Set Default Monospace Fallback Font: ",
      sentenceWords4:
        "This change ensures that when a specified monospace font is missing, a consistent fallback font is used. Font selection also remains stable and predictable, even when the user installs new font packages. No jarring font changes should occur as appeared in previous versions.",
    },
  ];

  const sentence2 = [
    {
      Title: "System enhancements",
      sentenceTitle1: "GNU Toolchain Update:  ",
      sentenceWords1:
        "The updates to the GNU Toolchain ensures Fedora stays current with the latest features, improvements, and bug and security fixes from the upstream gcc, glibc, binutils, and gdb projects. They guarantees a working system compiler, assembler, static and dynamic linker, core language runtimes, and debugger.",
      sentenceTitle2: "Package-specific RPM Macros For Build Flags:",
      sentenceWords2:
        "This change provides a consistent and standard way for packages to add to the default list of compiler flags. It also offers a cleaner and simpler method for package maintainers to make per-package adjustments to build flags. This avoids the need to manually edit and re-export environmental variables, and prevents potential issues that could arise from the old manual method. It ensures the consistent applications of flag adjustments.",
      sentenceTitle3: "Build Fedora CoreOS using Containerfile: ",
      sentenceWords3:
        " This change brings the FCOS build process under a standard container image build, moving away from the custom tool, CoreOS Assembler. It also means that anyone with Podman installed can build FCOS. This simplifies the process for both individual users and automated pipelines.",
    },
  ];

  const sentence3 = [
    {
      Title: "Upgrades and removals",
      sentenceTitle1: "Deprecate The Gold Linker: :  ",
      sentenceWords1:
        "The updates to the GNU Toolchain ensures Fedora stays current with the latest features, improvements, and bug and security fixes from the upstream gcc, glibc, binutils, and gdb projects. They guarantees a working system compiler, assembler, static and dynamic linker, core language runtimes, and debugger.",
      sentenceTitle2: "Retire python-nose:",
      sentenceWords2:
        "This change provides a consistent and standard way for packages to add to the default list of compiler flags. It also offers a cleaner and simpler method for package maintainers to make per-package adjustments to build flags. This avoids the need to manually edit and re-export environmental variables, and prevents potential issues that could arise from the old manual method. It ensures the consistent applications of flag adjustments.",
      sentenceTitle3: "Build Fedora CoreOS using Containerfile: ",
      sentenceWords3:
        " This change brings the FCOS build process under a standard container image build, moving away from the custom tool, CoreOS Assembler. It also means that anyone with Podman installed can build FCOS. This simplifies the process for both individual users and automated pipelines.",
      sentenceTitle4: "GNU Toolchain Update:  ",
      sentenceWords4:
        "The updates to the GNU Toolchain ensures Fedora stays current with the latest features, improvements, and bug and security fixes from the upstream gcc, glibc, binutils, and gdb projects. They guarantees a working system compiler, assembler, static and dynamic linker, core language runtimes, and debugger.",
      sentenceTitle5: "GNU Toolchain Update:  ",
      sentenceWords5:
        "The updates to the GNU Toolchain ensures Fedora stays current with the latest features, improvements, and bug and security fixes from the upstream gcc, glibc, binutils, and gdb projects. They guarantees a working system compiler, assembler, static and dynamic linker, core language runtimes, and debugger.",
      sentenceTitle6: "GNU Toolchain Update:  ",
      sentenceWords6:
        "The updates to the GNU Toolchain ensures Fedora stays current with the latest features, improvements, and bug and security fixes from the upstream gcc, glibc, binutils, and gdb projects. They guarantees a working system compiler, assembler, static and dynamic linker, core language runtimes, and debugger.",
    },
  ];
  return (
    <div className="mt-5">
      {/* {BetaHighlights} */}
      <div>
        {sentence.map((sen) => (
          <div className="mb-7">
            <div className="text-4xl font-bold">{sen.Title}</div>
            <div className="text-3xl font-semibold py-6">{sen.Title2}</div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle1}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords1}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle2}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords2}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle3}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords3}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle4}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords4}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* {system enhancements} */}
      <div>
        {sentence2.map((sen) => (
          <div>
            <div className="text-4xl font-bold">{sen.Title}</div>

            <div className="py-5 mt-4">
              <p className="font-semibold">
                {sen.sentenceTitle1}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords1}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle2}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords2}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle3}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords3}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* {upgrade} */}
      <div>
        {sentence3.map((sen) => (
          <div>
            <div className="text-4xl font-bold">{sen.Title}</div>

            <div className="py-5 mt-4">
              <p className="font-semibold">
                {sen.sentenceTitle1}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords1}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle2}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords2}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle3}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords3}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle4}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords4}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle3}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords3}
                </span>
              </p>
            </div>
            <div className="py-5">
              <p className="font-semibold">
                {sen.sentenceTitle3}{" "}
                <span className="font-light text-gray-700">
                  {sen.sentenceWords3}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* {more info} */}

      <div>
        <div>
          <p className="font-bold py-5 text-4xl">More Information</p>
        </div>
        <div>
          <p className="text-gray-700 py-3">
            Details and more information on the many great changes landing in
            Fedora Linux 43 are available on the Change Set page.
          </p>
        </div>
        <div>
          <p className="font-semibold border-t w-fit py-3 border-gray-300 text-sm">
            Like this:
          </p>
        </div>
        <div className="flex gap-5">
          <button className="border rounded-md border-gray-300 px-4 text-sm py-1">
            Like
          </button>
          <div className="flex relative">
            <img
              src="https://2.gravatar.com/avatar/20ffd8c28c266eccc79467be2d284eeb6f6e82ccd88069bc9e9f8fedf5844fcb?s=96&d=retro&r=G"
              className="w-7 h-7order rounded-full border-gray-300"
            />
            <img
              src="https://2.gravatar.com/avatar/50f031507fd009587ec1a79ee467280441be952ec8b2454b4e77423219b407ce?s=96&d=retro&r=G"
              className="w-7 h-7 border rounded-full border-gray-300 absolute left-5"
            />
            <img
              src="https://2.gravatar.com/avatar/bd839469b26da64420a33ab0e66f9c875ad1b3cdf203974c7f34fa8ec720353a?s=96&d=retro&r=G"
              className="w-7 h-7 border rounded-full border-gray-300 absolute left-10"
            />
            <img
              src="https://2.gravatar.com/avatar/ed39cbfe82f44318686f715c2eb1a79643b522934c9dd253240e811ad64771fa?s=96&d=retro&r=G"
              className="w-7 h-7 border rounded-full border-gray-300 absolute left-15"
            />
            <img
              src="https://1.gravatar.com/avatar/af11ed4be2cf8ba1081ec3c70d93c7744747efa6e3c19591e8e86665fb0dc89e?s=96&d=retro&r=G"
              className="w-7 h-7 border rounded-full border-gray-300 absolute left-20"
            />
          </div>
          <div>
            <p className="text-blue-500 ml-20 translate-1 text-sm">9 Likes</p>
          </div>
        </div>
        <div className="py-10 flex gap-5 flex-wrap">
          <button className="bg-cyan-600 text-sm shrink-0 px-3 py-1 text-white font-semibold">
            FEDORA PROJECT COMMUNITY
          </button>
          <div className="bg-gray-200 px-3 py-1 text-sm rounded-l-full">
            Beta
          </div>
          <div className="bg-gray-200 px-3 py-1 text-sm rounded-l-full">
            F43
          </div>
          <div className="bg-gray-200 px-3 py-1 text-sm rounded-l-full">
            FEDORA LINUX 42
          </div>
        </div>
        <div className="py-10 bg-black px-4 rounded-md flex gap-5">
          <div>
            <img
              src="https://secure.gravatar.com/avatar/5b6079cda5c141242e3ec8ce92ab78afdf7fc6a2367978c27fb1e0d9759d2290?s=192&d=retro&r=g"
              className="w-20 rounded-full"
            />
          </div>
          <div className="w-full">
            <p className="text-white font-bold">Aoife Moloney</p>
            <p className="text-white">
              Aoife (FAS: amoloney) is the current Fedora Operations Architect
              (FOA). She is based in Waterford, Ireland and has been using
              Fedora Linux since 2018 when she joined the Red Hat Community
              Platform Engineering team. There, she served as a project manager,
              product owner, and general “cat herder”. You can find Aoife on
              chat.fedoraproject.org as @amoloney:fedora.im, and she is happy to
              talk about anything.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BetaHighlights;

import React from "react";

const BetaRelease = () => {
  const sentence = [
    {
      Title: "How to get the beta release",
      words:
        "The Fedora CoreOS “next” stream moves to the beta release one week later, but content for F43 is still available from their current branched stream to enjoy now.",
      word2:
        "You can also update an existing system to the beta using DNF system-upgrade.",
    },
  ];
  const links = [
    { link: "Fedora Workstation 43 Beta" },
    { link: "Fedora KDE Plasma Desktop 43 Beta" },
    { link: "Fedora Server 43 Beta" },
    { link: "Fedora IoT 43 Beta" },
    { link: "Fedora Cloud 43 Beta" },
  ];
  return (
    <div>
      {sentence.map((sen) => (
        <div className="py-6">
          <p className="text-4xl font-bold">{sen.Title}</p>
          <p className="py-6 text-gray-700">
            You can download F43 Beta, or our pre-release edition versions, from
            any of the following places:
          </p>
          <ul className="list-disc px-5 marker:text-black">
            {links.map((lin, index) => (
              <li
                key={index}
                className="underline hover:decoration-gray-500 decoration-gray-300 hover:cursor-pointer py-2 text-cyan-500"
              >
                {lin.link}
              </li>
            ))}
          </ul>

          <div className="text-gray-700 py-4">{sen.words}</div>
          <div className="text-gray-700 py-5">{sen.word2}</div>
          <div>
            <p className="py-3 text-gray-700">
              The F43 Beta release content is also available for Fedora Spins
              and Labs, with the exception of the following:
            </p>
            <ul class="list-disc px-5 text-gray-700">
              <li className="py-3">
                Mate – not currently available on any architectures with F43
                content
              </li>
              <li>
                i3 – not currently available on aarch64 only with F43 content
              </li>
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BetaRelease;

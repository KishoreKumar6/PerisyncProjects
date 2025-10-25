function Dropdown() {
  const columns = [
    {
      title: "",
      items: [
        { name: "Ubuntu Desktop", desc: "Fast, modern and secure Linux" },
        { name: "Ubuntu Server", desc: "Scalable Linux for the cloud" },
        { name: "MAAS", desc: "Bare metal provisioning" },
        { name: "Snapcraft", desc: "App store for Linux" },
        { name: "OpenStack", desc: "Enterprise-grade cloud platform" },
      ],
    },
    {
      title: "",
      items: [
        { name: "MicroCloud", desc: "Lightweight, automated clouds" },
        { name: "Ubuntu Pro", desc: "Security & compliance subscription" },
        {
          name: "Enterprise-grade support",
          desc: "24/7 support for the full-stack",
        },
        { name: "Livepatch", desc: "Stay patched and defer reboots" },
      ],
    },
    {
      title: "",
      items: [
        { name: "Kubernetes", desc: "Containerized workloads" },
        { name: "AI", desc: "Build and run your AI projects on Ubuntu" },
        { name: "Juju", desc: "Orchestration engine for operators" },
        { name: "Certified hardware", desc: "Ubuntu hardware you can trust" },
      ],
    },
  ];

  return (
    <div className="absolute left-0 top-full w-[70rem] bg-[#2d2d2d] border border-gray-800 shadow-lg py-8 px-10 mt-2 z-50 grid grid-cols-3 gap-10">
      {columns.map((col, i) => (
        <div key={i} className="space-y-3 ">
          {col.items.map((item, ind) => (
            <div key={ind} className="hover:bg-white/20 px-2 cursor-pointer">
              <h4 className="font-semibold  text-white cursor-pointer">
                {item.name}
              </h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      ))}

      <div className="col-span-3 border-t border-gray-800 mt-6 pt-4 flex justify-end">
        <button className="bg-transparent border border-gray-600 text-sm px-4 py-2 rounded text-gray-300 hover:text-white">
          Contact us
        </button>
      </div>
    </div>
  );
}

export default Dropdown;

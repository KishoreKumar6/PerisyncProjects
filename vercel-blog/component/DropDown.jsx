function Dropdown() {
  const columns = [
    {
      items: [
        { name: "AI SDK", desc: "The AI Toolkit for TypeScript" },
        { name: "AI Gateway", desc: "One endpoint, all your models" },
        { name: "Vercel Agent", desc: "Bare metal provisioning" },
      ],
    },
    {
      items: [
        { name: "CI/CD", desc: "Lightweight, automated clouds" },
        {
          name: "Content Delivery",
          desc: "Security & compliance subscription",
        },
        {
          name: "Fluid Compute",
          desc: "24/7 support for the full-stack",
        },
        { name: "Observability", desc: "Stay patched and defer reboots" },
      ],
    },
    {
      items: [
        { name: "Bot Management", desc: "Containerized workloads" },
        { name: "BotID", desc: "Build and run your AI projects" },
        {
          name: "Platform Security",
          desc: "Orchestration engine for operators",
        },
        {
          name: "Web Application Firewall",
          desc: "Granular hardware you can trust",
        },
      ],
    },
  ];

  return (
    <div className="absolute left-0 bg-white top-full w-[700px] border border-gray-200 shadow-lg py-8 px-10 mt-2 z-50 grid grid-cols-3 gap-10 rounded-2xl">
      {columns.map((col, i) => (
        <div key={i} className="space-y-3 ">
          {col.items.map((item, ind) => (
            <div key={ind} className="px-2 cursor-pointer">
              <h4 className="font-semibold text-sm text-black cursor-pointer">
                {item.name}
              </h4>
              <p className="text-xs text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Dropdown;

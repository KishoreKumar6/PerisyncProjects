import React from "react";

const Cloud = () => {
  const blogData = [
    {
      id: 1,
      category: "CLOUD COMPUTING",
      title:
        "Cloud Computing for the Modern Workforce: Why Cloud Engineers are the Backbone of Remote Teams",
      readTime: "11 MINS",
      image:
        "https://dev.d2nvytjrmhykch.amplifyapp.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2Fhyqoo%2Fblogs%2Fthumbnail%2Fpeople-with-cloud-network-storage-symbols.jpg&w=1920&q=75",
      description:
        "Cloud engineers are the pillars of distributed teams, creating and supporting cloud infrastructure that drives collaboration, scalability, and security. Their efforts provide instant access to tools and data everywhere, which helps teams remain productive and connected in an adaptive, distributed work culture fueled by flexibility and digital innovation.",
    },
  ];
  return (
    <div className="px-8">
      <div className="relative flex flex-col md:flex-row gap-7 max-w-7xl mx-auto pb-5 mt-8">
        {blogData.map((item, index) => (
          <div
            className="flex flex-col md:flex-row items-center gap-10"
            key={index}
          >
            <div className="w-full md:w-1/2">
              <div className="flex gap-10">
                <div className="text-green-800 font-bold text-md">
                  {item.category}
                </div>
                <p className="text-gray-400 text-xs flex items-center">
                  {item.readTime}
                </p>
              </div>
              <div className="font-extrabold mt-1 text-[230%]">
                {item.title}
              </div>
              <div className="text-gray-500 text-lg mt-5">
                {item.description}
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <img src={item.image} className="rounded-md w-full h-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cloud;

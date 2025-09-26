import React from "react";

const Trends = () => {
  const blogData = [
    {
      id: 1,
      category: "TRENDS/INSIGHT",
      title: "Top 4 Traits of a Great Product Manager",
      readTime: "4 MINS",
      image:
        "https://dev.d2nvytjrmhykch.amplifyapp.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2Fhyqoo%2Fblogs%2Fthumbnail%2Fworkaholic-businesswoman-pointing-financial-strategy-using-monitor-working-overtime-company-meeting-office-room-1320x880.jpg&w=1920&q=75",
      description:
        "Explore the top traits that define an exceptional Product Manager. Visionary thinking allows them to foresee market trends and set clear product goals. Strong communication skills enable them to collaborate effectively with teams and stakeholders. Adaptability ensures they can pivot and navigate challenges in a fast-paced environment. Empathy helps them understand user needs and build products that resonate. Discover how these four key qualities—vision, communication, adaptability, and empathy—set great Product Managers apart and drive successful product outcomes. Whether you're aspiring to be one or just curious, learn what makes a Product Manager truly exceptional.",
    },
  ];
  return (
    <div className="px-8">
      <div className="relative flex flex-col gap-7 max-w-7xl mx-auto pb-5 mt-8">
        {blogData.map((item, index) => (
          <div className="flex flex-col lg:flex-row gap-10" key={index}>
            <div className="w-full lg:w-1/2">
              <div className="flex gap-10">
                <div className="text-green-800 font-bold text-md">
                  {item.category}
                </div>
                <p className="text-gray-400 text-xs flex items-center">
                  {item.readTime}
                </p>
              </div>
              <div className="font-extrabold mt-1 text-[210%]">
                {item.title}
              </div>
              <div className="text-gray-500 text-lg mt-5">
                {item.description}
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <img src={item.image} className="rounded-md w-full h-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trends;

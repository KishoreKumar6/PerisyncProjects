import React from "react";

const Developer = () => {
  const blogData = [
    {
      id: 1,
      category: "DEVELOPER JOURNEY",
      title: "Ruby vs. Python: What Is the Difference?",
      readTime: "10 MINS",
      image:
        "https://dev.d2nvytjrmhykch.amplifyapp.com/_next/image?url=https%3A%2F%2Fhyqoo.b-cdn.net%2Fhyqoo%2Fblogs%2Fthumbnail%2Fclose-up-man-writing-code-laptop.jpg&w=1920&q=75",
      description:
        "Compare Ruby and Python to understand their strengths and differences. Explore how their syntax, performance, frameworks, and typical use cases vary. Whether you're building web applications, automating tasks, or diving into data, find out which language is the better fit for your specific development goals.",
    },
  ];
  
  return (
    <div className="px-8">
      <div className="relative flex flex-col gap-7 max-w-7xl mx-auto pb-5 mt-8">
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
              <div className="font-extrabold mt-1 text-[210%]">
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

export default Developer;

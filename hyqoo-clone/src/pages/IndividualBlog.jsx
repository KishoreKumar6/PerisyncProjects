import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import LineImage from "../assets/lineImage.png";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const IndividualBlog = () => {
  const { category, slug } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [recentArticles, setRecentArticles] = useState([]);

  const [trendingArticles, setTrendingArticles] = useState([]);

  const fetchBlog = async (id, category, slug) => {
    try {
      const response = await axios.get(
        `https://hyqoo.perisync.work/api/v1/hq/public/blog/view`,
        {
          params: {
            id: id,
            category: category,
            slug: slug,
          },
          headers: {
            "Content-Type": "application/json",
            Token: "9Gp6EwkYZ0wQoev8FoFU",
          },
        }
      );

      if (response?.data) {
        setArticle(response.data);
      }
    } catch (error) {
      console.error("Error fetching blog:", error);
    }
  };

  const fetchTrending = async () => {
    try {
      const response = await axios.get(
        `https://hyqoo.perisync.work/api/v1/hq/public/blog/list`,
        {
          params: {
            category: "featured",
            size: 10,
            page: 1,
            sortBy: "published_at",
            sortOrder: "desc",
          },
          headers: {
            "Content-Type": "application/json",
            Token: "9Gp6EwkYZ0wQoev8FoFU",
          },
        }
      );
      console.log("trending resp ", response);
      if (response?.data?.data) {
        setTrendingArticles(response?.data?.data);
      }
    } catch (error) {
      console.error("Error fetching trending blogs:", error);
    }
  };

  const fetchRecentBlogs = async () => {
    try {
      const response = await axios.get(
        `https://hyqoo.perisync.work/api/v1/hq/public/blog/list`,
        {
          params: {
            size: 3,
            page: 1,
            sortBy: "published_at",
            sortOrder: "desc",
          },
          headers: {
            "Content-Type": "application/json",
            Token: "9Gp6EwkYZ0wQoev8FoFU",
          },
        }
      );

      if (response?.data?.data) {
        setRecentArticles(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching recent blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlog(state.id, category, slug);
    fetchRecentBlogs();
    fetchTrending();
  }, [category, slug]);

  if (!article) {
    return <p className="text-center mt-10">Loading article...</p>;
  }

  // console.log(article);
  // console.log(recentArticles);

  console.log("rerenders");
  console.log(category, slug);

  return (
    <div className="px-8">
      {/* Main blog */}
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center gap-10 mt-8">
          <div className="w-full md:w-1/2">
            <div className="flex gap-8">
              <p className="text-[15px] text-[#065F46] font-semibold uppercase">
                {article.category}
              </p>
              <p className="text-gray-400 uppercase text-[12px]">
                {article.readingTime} MINS
              </p>
            </div>

            <div>
              <p className="font-extrabold mt-1 text-[210%]">{article.title}</p>
            </div>

            <div>
              <p className="text-gray-500 text-lg mt-5">
                {article.description}
              </p>
            </div>
          </div>

          {/* Right image */}
          <div className="lg:w-1/2">
            <img
              src={article.thumbNail}
              className="rounded-sm"
              alt={article.title}
            />
          </div>
        </div>
      </section>

      <hr className="w-full mt-10 text-gray-300" />

      {/* Article content */}
      <section className="mt-20">
        <div className="flex lg:justify-between md:gap-8">
          <div
            dangerouslySetInnerHTML={{ __html: article?.markUp?.htmlString }}
            className="text-gray-500 text-lg w-4xl"
          ></div>

          <div className="md:flex flex-col gap-8 min-w-[280px] md:max-w-[200px] lg:max-w-[280px] hidden">
            <div class="w-full flex px-4 items-center rounded border border-[#DFE3E9] h-14">
              <div class="xs:hidden flex items-center h-full border-r  w-full border-[#DFE3E9]">
                <p class="text-gray-400 w-30">Share Article</p>
              </div>
              <div class="flex pl-4 gap-2 max-w-[140px] justify-between xs:justify-evenly w-full">
                <svg
                  class="text-gray-400 cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"
                  ></path>
                </svg>
                <svg
                  class="text-gray-400 cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 64 64"
                >
                  <path
                    fill="currentColor"
                    d="m60 16l-6 1l4-5l-7 2c-9-10-23 1-19 10C16 24 8 12 8 12s-6 9 4 16l-6-2c0 6 4 10 11 12h-7c4 8 11 8 11 8s-6 5-17 5c33 16 53-14 50-30Z"
                  ></path>
                </svg>
                <svg
                  class="text-gray-400 cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M19.707 3H4.347a1.3 1.3 0 0 0-1.306 1.306v15.388c0 .696.58 1.306 1.306 1.306h15.3a1.3 1.3 0 0 0 1.307-1.306V4.277C21.013 3.581 20.432 3 19.707 3M8.354 18.3H5.713V9.735h2.642zM7.019 8.545a1.53 1.53 0 0 1-1.538-1.539c0-.841.696-1.538 1.538-1.538s1.54.697 1.54 1.538s-.64 1.54-1.54 1.54M18.371 18.3h-2.642v-4.152c0-.987-.029-2.293-1.393-2.293c-1.394 0-1.597 1.103-1.597 2.206V18.3h-2.642V9.735h2.584v1.19h.029c.377-.696 1.22-1.393 2.526-1.393c2.7 0 3.193 1.742 3.193 4.123V18.3z"
                  ></path>
                </svg>
              </div>
            </div>
            <div className="font-bold text-2xl">
              <p>Trading Articles</p>
            </div>

            {trendingArticles.map((trend, ind) => (
              <div key={ind}>
                <label className="border border-gray-300 rounded-full  px-4 text-orange-600 font-bold">
                  {trend.category}
                </label>
                <p
                  className="flex flex-wrap text-xl font-bold hover:underline cursor-pointer mt-3"
                  onClick={() =>
                    navigate(`/blog/${trend?.category}/${trend?.slug}`, {
                      state: { id: trend?.id },
                    })
                  }
                >
                  {trend.title}
                </p>
              </div>
            ))}

            <div class="flex flex-col items-center justify-center w-full text-center px-6 pt-5 pb-[30px] bg-[#EB532E1F] mt-10">
              <h2 class="font-bold text-3xl w-full mb-4 text-left">
                Stay up to date
              </h2>
              <p class="text-base text-left mb-7 w-full ">
                Subscribe and get fresh content delivered right to your inbox
              </p>
              <div class="w-full newsletter-form">
                <div>
                  <div class="flex flex-wrap items-center justify-center gap-4">
                    <div class="flex-grow max-w-md">
                      <label for="email" class="sr-only">
                        Email Address
                      </label>
                      <input
                        id="email"
                        placeholder="Email Address *"
                        required=""
                        class="w-full px-4 py-3 border rounded-lg bg-white text-gray-700"
                        type="email"
                        value=""
                        name="data[email]"
                      />
                    </div>
                    <button class="px-6 py-3 bg-orange-500 text-white rounded-lg text-lg font-semibold hover:bg-orange-600">
                      Notify Me
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="font-bold text-center text-2xl">
                Hire Hyqoo Experts
              </p>
              <p className="border border-gray-300 text-center rounded-full py-3 mt-6 hover:bg-orange-600 transition-all duration-300 hover:text-white cursor-pointer">
                Generative AI
              </p>
              <p className="border border-gray-300 text-center rounded-full py-3 mt-4 hover:bg-orange-600 transition-all duration-300 hover:text-white cursor-pointer">
                Data Management
              </p>
              <p className="border border-gray-300 text-center rounded-full py-3 mt-4 hover:bg-orange-600 transition-all duration-300 hover:text-white cursor-pointer">
                Software Development
              </p>
              <p className="border border-gray-300 text-center rounded-full py-3 mt-4 hover:bg-orange-600 transition-all duration-300 hover:text-white cursor-pointer">
                Cloud Computing
              </p>
              <p className="border border-gray-300 text-center rounded-full py-3 mt-4 hover:bg-orange-600 transition-all duration-300 hover:text-white cursor-pointer">
                Product Engineering
              </p>
              <p className="border border-gray-300 text-center rounded-full py-3 mt-4 hover:bg-orange-600 transition-all duration-300 hover:text-white cursor-pointer">
                Cyber Security
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="w-full mt-20 text-gray-300" />

      {/* Recent Publications */}
      <section className="mt-20 ">
        <div>
          <p className="font-extrabold text-2xl lg:text-4xl">
            Recent Publications
          </p>
          <img
            src={LineImage}
            className="w-full h-0.5 mt-5 rotate-900"
            alt="line"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2  lg:grid-cols-3 px-20 lg:px-0">
          {recentArticles.length > 0 ? (
            recentArticles.map((blog, ind) => (
              <div
                onClick={() =>
                  navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                    state: { id: blog?.id },
                  })
                }
                key={ind}
                className="rounded-lg shadow-lg hover:shadow-md border border-gray-100 hover:border-orange-600 group transition-all duration-500 cursor-pointer relative pb-5"
              >
                <img
                  src={blog.thumbNail}
                  className="h-50 w-full object-cover rounded-t-lg"
                />
                <div className="p-5">
                  <label className="text-orange-600 border rounded-full px-3 border-gray-300 uppercase text-xs py-1 font-bold">
                    {blog.category}
                  </label>
                  <label className="text-xs ml-6 text-gray-500">
                    {blog.readingTime} MINS
                  </label>
                  <div className="flex justify-between">
                    <p className="font-bold text-xl mt-5 group-hover:underline">
                      {blog.title}
                    </p>
                    <div className="flex items-center">
                      <ArrowUpRight />
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-800">{blog.description}</p>
                  </div>
                  <div className="invisible group-hover:visible absolute bottom-3 right-3">
                    <div className="flex gap-3">
                      <p className="text-orange-600 uppercase text-xs">
                        Continue Reading
                      </p>
                      <ArrowRight size={20} className="text-orange-600" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No recent articles found.</p>
          )}
        </div>

        <div className="flex justify-center mt-8">
          <button
            className="border rounded-lg w-[30%] px-4 py-3 hover:bg-orange-700 cursor-pointer mt-5 bg-orange-600 text-white font-semibold"
            onClick={() => navigate("/blog")}
          >
            View all posts
          </button>
        </div>

        <hr className="text-gray-300 mt-20"></hr>

        <section className="px-4 mt-20">
          <div className="relative z-10 flex-col  items-center justify-center w-full px-4 xl:px-0 mx-auto bg-opacity-50 mb-8 last:mb-0 rounded-xl max-w-7xl">
            <div className="flex flex-col items-center justify-center w-full p-6 text-center rounded-xl py-14">
              <h2 className="font-bold md:text-6xl text-3xl w-full mb-4 max-w-2xl mx-auto">
                Stay up to date
              </h2>
              <p className="text-2xl md:text-2xl md:mb-8 mb-10 w-full max-w-2xl mx-auto">
                Subscribe and get fresh content delivered right to your inbox
              </p>
              <div className="w-full newsletter-form">
                <div>
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <div className="flex-grow max-w-md">
                      <label for="email" className="sr-only">
                        Email Address*
                      </label>
                      <input
                        id="email"
                        placeholder="Email Address*"
                        required=""
                        className="w-full px-4 py-3 border rounded-lg bg-white text-gray-700"
                        type="email"
                        value=""
                        name="data[email]"
                      />
                    </div>
                    <button className="px-8 py-3 bg-[#eb532e] text-white rounded-lg text-lg font-semibold hover:bg-[#eb532e]">
                      Notify Me
                    </button>
                  </div>
                </div>
              </div>
              <div className=" text-sm w-full text-center mt-12">
                We care about protecting your data. Read our{" "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className=""
                  href="/privacy-policy"
                >
                  Privacy Policy
                </a>
                .
              </div>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
};

export default IndividualBlog;

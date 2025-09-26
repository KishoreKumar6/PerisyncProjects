import React, { useState, useEffect } from "react";
import LineImage from "../assets/lineImage.png";
import { Search, SlidersHorizontal } from "lucide-react";
import "./fonts.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Blog = () => {
  const categories = [
    "All",
    "Artificial-Intelligence",
    "Blockchain",
    "Cloud-Computing",
    "Cyber-Security",
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 12;
  const navigate = useNavigate();
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `https://hyqoo.perisync.work/api/v1/hq/public/blog/list`,
          {
            params: {
              size: 11,
              page: currentPage,
              category:
                selectedCategory.toLowerCase() === "all"
                  ? ""
                  : selectedCategory.toLowerCase(),
              searchKey: searchTerm.toLowerCase(),
              sortBy: "published_at",
              sortOrder: "desc",
            },
            headers: {
              "Content-Type": "application/json",
              Token: "9Gp6EwkYZ0wQoev8FoFU",
            },
          }
        );

        if (response.data && response.data.data) {
          console.log(response.data);
          console.log(response.data.data);
          setBlogs(response.data.data);
        } else {
          setBlogs([]);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, selectedCategory, searchTerm]);

  const filteredBlogs = blogs.filter((blog) => {
    const matchCategory =
      selectedCategory === "All" ||
      blog.category?.toLowerCase().trim() ===
        selectedCategory.toLowerCase().trim();
    console.log("Matched", matchCategory);

    const matchSearch = blog.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    console.log("matchSearch", matchSearch);
    return matchCategory && matchSearch;
  });

  function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  // const rootUrl = "https://dev.d2nvytjrmhykch.amplifyapp.com";

  return (
    <div className="mx-auto w-[95%]">
      <section>
        <div className="flex justify-center mt-4">
          <img src={LineImage} className="w-[20%]" alt="line" />
        </div>
        <p className="text-center text-3xl lg:text-6xl md:text-4xl font-bold mt-4">
          Hyqoo Blogs
        </p>
        <p className="lg:text-xl text-center mt-5 text-gray-500 mx-auto max-w-4xl">
          The Hyqoo Blog is your source for trends, deep dives, analyses, talent
          resources, and more – <br className="hidden lg:flex" /> covering
          today's newest technologies and their applications by the world's
          leading organizations.
        </p>
        <hr className="border-orange-600 mt-5" />
      </section>

      {/* Filter + Search */}
      <section className="mt-12">
        <div className="lg:flex justify-between">
          <div className="justify-center lg:justify-start flex flex-wrap gap-5 mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-orange-600 text-white"
                    : "bg-white border border-gray-200 text-gray-900 hover:bg-orange-600 hover:text-white transition-all duration-500 "
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="mb-5 lg:mb-0">
            <div className="relative">
              <SlidersHorizontal className="absolute top-2 left-2 text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border-l-2 border-orange-600 px-8 py-2 cursor-pointer"
              >
                {categories.map((cat, ind) => (
                  <option key={ind} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="w-full md:w-2/3 bg-gradient-to-r from-orange-500 via-orange-200 to-gray-200 p-[2px] rounded-md relative">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="w-full px-12 py-2 rounded-md bg-white focus:outline-none text-lg relative"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute bottom-3 left-3">
              <Search size={25} className="text-gray-500" />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-9">
          <img src={LineImage} className="w-[20%]" alt="line" />
        </div>
        <p className="text-center text-2xl md:text-4xl font-bold mt-2">
          From the blog
        </p>
        <p className="lg:text-2xl text-md text-center mt-3 text-gray-500 mx-auto max-w-4xl">
          Recent articles across technology, staffing, talent, and more.
        </p>
      </section>

      {/* Loader */}
      {loading && (
        <p className="text-center text-gray-500 mt-10">Loading blogs...</p>
      )}

      {!loading && (
        <>
          <section className="mt-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: 1 */}
              <div className="w-full ">
                {filteredBlogs.slice(0, 1).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden lg:h-[100%] h-65"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="lg:text-[130%]  leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[70%] lg:text-[90%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[200%] text-[120%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: 2 */}
              <div className="flex flex-col gap-8">
                {filteredBlogs.slice(1, 3).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden h-60"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="lg:text-[100%] leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[60%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[160%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-md font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="">
            <div className="grid lg:grid-cols-2 gap-8 mt-8">
              <div className="w-full">
                {filteredBlogs.slice(3, 4).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden  lg:h-130 h-70"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="lg:text-[130%] leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[80%] lg:text-[90%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[200%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full">
                {filteredBlogs.slice(4, 5).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden lg:h-full h-70"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="lg:text-[130%] leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[90%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[200%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              <div>
                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filteredBlogs.slice(5, 7).map((blog) => (
                    <div
                      onClick={() =>
                        navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                          state: { id: blog?.id },
                        })
                      }
                      key={blog.id}
                      className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden h-65"
                    >
                      <img
                        src={blog.thumbNail}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-8 flex flex-col justify-end"
                      >
                        <div className="flex flex-col justify-between">
                          <p
                            className="text-[100%] leading-5 font-bold text-white "
                            style={{ fontFamily: "Telegraph Ultra Bolt" }}
                          >
                            {capitalizeFirstLetter(blog.category)}
                          </p>
                          <p
                            className="text-white text-[60%] mt-3"
                            style={{ fontFamily: "Montserrat, sans-serif" }}
                          >
                            {blog.readingTime} MINUTES READ
                          </p>
                        </div>
                        <h3
                          className="text-[100%] font-extrabold mt-5 text-white"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.title}
                        </h3>

                        <button className="mt-4 text-left text-white text-md font-semibold hover:underline">
                          Read More →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 mt-8">
                  {filteredBlogs.slice(7, 8).map((blog) => (
                    <div
                      onClick={() =>
                        navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                          state: { id: blog?.id },
                        })
                      }
                      key={blog.id}
                      className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden h-65"
                    >
                      <img
                        src={blog.thumbNail}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                      >
                        <div className="flex justify-between">
                          <p
                            className="lg:text-[130%] leading-5 font-bold text-white "
                            style={{ fontFamily: "Telegraph Ultra Bolt" }}
                          >
                            {capitalizeFirstLetter(blog.category)}
                          </p>
                          <p
                            className="text-white text-[65%]"
                            style={{ fontFamily: "Montserrat, sans-serif" }}
                          >
                            {blog.readingTime} MINUTES READ
                          </p>
                        </div>
                        <h3
                          className="lg:text-[130%] font-extrabold mt-2 text-white"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.title}
                        </h3>

                        <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                          Read More →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full">
                {filteredBlogs.slice(8, 9).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden lg:h-[100%] h-70"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="lg:text-[130%] leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[90%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[200%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
              <div className="w-full">
                {filteredBlogs.slice(9, 10).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden lg:h-135 h-70"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="text-[130%] leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[90%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[200%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full">
                {filteredBlogs.slice(10, 11).map((blog) => (
                  <div
                    onClick={() =>
                      navigate(`/blog/${blog?.category}/${blog?.slug}`, {
                        state: { id: blog?.id },
                      })
                    }
                    key={blog.id}
                    className="relative bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden lg:h-135 h-70"
                  >
                    <img
                      src={blog.thumbNail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 
                    bg-gradient-to-b from-transparent via-[#35343A]/80 to-[#35343A]/100 hover:via-[#EB532E]/80 hover:to-[#EB532E]/100 transition-all duration-300
                    p-10 flex flex-col justify-end"
                    >
                      <div className="flex justify-between">
                        <p
                          className="text-[130%] leading-5 font-bold text-white "
                          style={{ fontFamily: "Telegraph Ultra Bolt" }}
                        >
                          {capitalizeFirstLetter(blog.category)}
                        </p>
                        <p
                          className="text-white text-[90%]"
                          style={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          {blog.readingTime} MINUTES READ
                        </p>
                      </div>
                      <h3
                        className="lg:text-[200%] font-extrabold mt-2 text-white"
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        {blog.title}
                      </h3>

                      <button className="mt-4 text-left text-white text-lg font-semibold hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {filteredBlogs.length === 0 && (
              <p className="text-center text-gray-500">No Result</p>
            )}
          </section>

          <section className="flex justify-center mt-20">
            <div className="flex flex-wrap gap-2">
              <button class="px-3 py-1 rounded text-gray-600 hover:text-black">
                ←
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 rounded-md cursor-pointer ${
                      currentPage === pageNum
                        ? "bg-orange-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}
              <button class="px-3 py-1 rounded text-gray-600 hover:text-black">
                →
              </button>
            </div>
          </section>

          <section className="px-4 mt-20">
            <div className="relative z-10 flex-col  items-center justify-center w-full px-4 xl:px-0 mx-auto bg-[#F3E1DD] bg-opacity-50 mb-8 last:mb-0 rounded-xl max-w-7xl">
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
        </>
      )}
    </div>
  );
};

export default Blog;

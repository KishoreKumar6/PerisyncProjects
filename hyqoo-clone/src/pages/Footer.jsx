import React from "react";
import footer1 from "../assets/footer1.png";
import footer2 from "../assets/footer2.png";
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  const jobCategories = [
    {
      title: "Generative AI",
      roles: [
        "Prompt Engineer",
        "AI Product Manager",
        "Generative AI Engineer",
        "AI Integration Specialist",
        "Data Privacy Consultant",
        "AI Security Specialist",
        "AI Auditor",
        "Machine Managers",
        "AI Ethicist",
        "Generative AI Safety Engineer",
        "Generative AI Architect",
        "Data Annotator",
      ],
    },
    {
      title: "Data Management",
      roles: [
        "Data Architect",
        "Data Engineer",
        "Data Modeler",
        "Data Visualization Analyst",
        "Data QA",
        "Data Analyst",
        "Data Scientist",
        "Data Governance",
        "Database Operations",
      ],
    },
    {
      title: "Software Development",
      roles: [
        "Front-End Engineer",
        "Backend Engineer",
        "Full Stack Engineer",
        "QA Engineer",
        "DevOps Engineer",
        "Mobile App Developer",
        "Software Architect",
        "Project Manager",
        "Scrum Master",
      ],
    },
    {
      title: "Cloud Computing",
      roles: [
        "Cloud Platform Architect",
        "Cloud Platform Engineer",
        "Cloud Software Engineer",
        "Cloud Data Engineer",
        "System Administrator",
        "Cloud DevOps Engineer",
        "Site Reliability Engineer",
      ],
    },
    {
      title: "Product Engineering",
      roles: [
        "Product Manager",
        "Business Analyst",
        "Technical Product Manager",
        "UI UX Designer",
        "UI UX Developer",
      ],
    },
    {
      title: "Cyber Security",
      roles: [
        "Application Security Engineer",
        "Security Engineer",
        "Network Security Engineer",
        "Information Security Analyst",
        "IT Security Specialist",
        "Cybersecurity Analyst",
        "Security System Administrator",
      ],
    },
  ];

  return (
    <div className=" mx-auto w-[93%]">
      <section>
        <div className="mt-15">
          <h1 className="text-3xl font-extrabold ">Hyqoo Experts</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 mt-8">
          {jobCategories.map((category, index) => {
            return (
              <div key={index}>
                <div>
                  <p className="text-orange-600 font-semibold mb-5 mt-5">
                    {category.title}
                  </p>
                  <ul className="space-y-4">
                    {category.roles.map((rol, i) => (
                      <li key={i} className="text-gray-600">
                        {rol}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-7">
          <button className="text-gray-600 ">Back to top</button>
        </div>
        <div className="flex mt-10 gap-5 text-gray-600 justify-center">
          <a href="#" className="hover:underline">
            Community
          </a>
          <a href="#" className="hover:underline">
            Contact Us
          </a>
          <a href="#" className="hover:underline">
            Terms
          </a>
          <a href="#" className="hover:underline">
            Privacy
          </a>
        </div>
      </section>

      <footer>
        <div className="h-100 border-t-2 border-gray-300 mt-15">
          <div className="mt-7 flex justify-between flex-wrap">
            <div>
              <div className="flex gap-7 text-gray-400">
                <Instagram className="cursor-pointer" />
                <Facebook className="cursor-pointer" />
                <Twitter className="cursor-pointer" />
                <Linkedin className="cursor-pointer" />
              </div>
              <div>
                <p className="text-gray-600 mt-5">
                  © 2025 Hyqoo LLC. All rights reserved.
                </p>
                <p className="text-gray-600 mt-2">
                  110 Allen Road, Basking Ridge, New Jersey 07920. V0.7.7
                </p>
              </div>
            </div>
            <div className="flex mt-10 lg:mt-0 justify-center flex-wrap gap-7">
              <img src={footer1} className="w-30 h-20 bg-black" />
              <img src={footer2} />
              <img src={footer2} />
              <img src={footer2} />
              <img src={footer2} />
            </div>
          </div>

          <div className="mt-10">
            <svg
              fill="none"
              viewBox="0 0 1112 394"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M171.213 108.954H44.988V.928H.832v292.624h44.156V156.904h126.225v136.648h44.161V.928h-44.161v108.026Zm473.305 135.509c-9.734 10.868-22.429 16.302-38.092 16.302-14.787 0-26.982-5.686-36.582-17.059-9.6-11.116-14.405-25.585-14.405-43.398 0-16.302 4.864-30.073 14.593-41.317 9.858-11.116 22.108-16.679 36.77-16.679 15.539 0 28.176 5.493 37.909 16.485 9.724 11.245 14.588 25.526 14.588 42.838 0 17.561-4.923 31.837-14.781 42.828Zm12.131-115.421c-16.807-16.803-35.888-25.209-57.238-25.209-25.144 0-46.057 9.357-62.736 28.052-16.554 18.828-24.822 42.263-24.822 70.315 0 27.67 8.268 50.729 24.822 69.176 16.426 18.323 37.087 27.482 61.979 27.482 21.731 0 41.064-8.654 57.995-25.966V394h42.833V108.95h-42.833v20.092Zm355.961 131.729c16.68 0 30.01-5.37 40-16.109 9.97-10.739 14.97-25.08 14.97-43.021 0-17.942-5-32.282-14.97-43.027-10.11-10.863-23.44-16.297-40-16.297-16.295 0-29.501 5.434-39.601 16.297-10.11 10.868-15.173 24.892-15.173 42.075 0 18.452 4.929 33.045 14.792 43.78 10.11 10.873 23.43 16.302 39.982 16.302Zm-182.228 0c16.679 0 30.009-5.37 39.995-16.109 9.977-10.739 14.975-25.08 14.975-43.021 0-17.942-4.998-32.282-14.975-43.027-10.11-10.863-23.44-16.297-39.995-16.297-16.297 0-29.503 5.434-39.603 16.297-10.11 10.868-15.168 24.892-15.168 42.075 0 18.452 4.924 33.045 14.787 43.78 10.11 10.873 23.43 16.302 39.984 16.302Zm182.228-156.928c27.55 0 50.92 9.417 70.13 28.24 18.95 18.829 28.43 41.952 28.43 69.364 0 27.671-9.54 50.863-28.61 69.558-19.21 18.575-42.78 27.863-70.7 27.863-27.676 0-50.863-9.481-69.563-28.433-9.084-9.08-15.92-19.324-20.592-30.677-4.77 11.527-11.888 21.944-21.379 31.247-19.21 18.575-42.774 27.863-70.697 27.863-27.675 0-50.857-9.481-69.562-28.433-18.699-18.695-28.042-42.199-28.042-70.503 0-26.66 9.536-49.337 28.612-68.037 19.081-18.699 42.328-28.052 69.745-28.052 27.552 0 50.923 9.417 70.127 28.24 9.263 9.204 16.228 19.448 20.964 30.702 4.77-11.279 11.898-21.582 21.394-30.89 19.081-18.699 42.328-28.052 69.743-28.052Zm-752.277 5.103 85.21 142.304-85.21 142.746h52.071l83.863-142.746-83.863-142.304h-52.071Zm132.211 37.255c0-23.401 18.967-42.368 42.367-42.368 23.401 0 42.368 18.967 42.368 42.368 0 23.4-18.967 42.367-42.368 42.367-23.4 0-42.367-18.967-42.367-42.367Z"
                fill="url(#a)"
              ></path>
              <defs>
                <linearGradient
                  id="a"
                  x1=".832"
                  y1="171.835"
                  x2="1304.11"
                  y2="171.835"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#C3C7D5"></stop>
                  <stop offset="1" stop-color="#C3C7D5" stop-opacity="0"></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;

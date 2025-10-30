"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const ticket = () => {
  const router = useRouter();
  const [priority, setPriority] = useState("low");
  const [textAreaBox, setTextArea] = useState("");

  const product = [
    {
      label: "Account",
      value: "account",
    },
    {
      label: "Uptime",
      value: "uptime",
    },
    {
      label: "MockAPI",
      value: "mockApi",
    },
    {
      label: "FromAPI",
      value: "formApi",
    },
    {
      label: "AppShare",
      value: "appShare",
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(product[0]?.value);

  const [selectedCategory, setSelectedCategory] = useState("");

  const getCategoryValues = (product) => {
    switch (product) {
      case "uptime":
        return [
          {
            label: "Monitor Setup Issues",
            value: "opt1",
          },
          {
            label: "Status Page Not Updating",
            value: "opt2",
          },
        ];
      case "account":
        return [
          {
            label: "Login / Password Issues",
            value: "opt1",
          },
          {
            label: "Workspace Limit Reached",
            value: "opt2",
          },
        ];
      case "mockApi":
        return [
          {
            label: "Endpoint Not Responding",
            value: "opt1",
          },
          {
            label: "Mock Server Responding",
            value: "opt2",
          },
        ];
      case "formApi":
        return [
          {
            label: "Form Not Submitting",
            value: "opt1",
          },
          {
            label: "Validation Not Working",
            value: "opt2",
          },
        ];
      case "appShare":
        return [
          {
            label: "AppShare 1",
            value: "opt1",
          },
          {
            label: "AppShare2",
            value: "opt2",
          },
        ];

      default:
        break;
    }
  };

  //   const testProduct = [
  //     { label: "FormApi", value: "formapi" },
  //     { label: "MockApi", value: "mockapi" },
  //   ];

  //   const [testSelectedProduct, setTestProduct] = useState(testProduct[0].value);

  //   const [selectedTestCategory, setSelectedTestCategory] = useState("");

  //   const getTestCategoryValues = (product) => {
  //     switch (product) {
  //       case "formapi":
  //         return [
  //           { label: "formOptions1", value: "formOptions1" },
  //           { label: "formOptions2", value: "formOptions2" },
  //         ];
  //       case "mockapi":
  //         return [
  //           { label: "mockOptions1", value: "mockOptions2" },
  //           { label: "mockOptions2", value: "mockOptions2" },
  //         ];
  //     }
  //   };

  const handlePost = async () => {
    try {
      const token = Cookies.get("cookie-test");

      const formData = new FormData();
      formData.append("serviceID", 3);
      formData.append("reachOut", false);
      formData.append("description", textAreaBox);
      formData.append("category", selectedCategory);
      formData.append("priority", priority);

      const res = await axios.post(
        `https://dev-api.zunoy.com/api/v1/support/newTicket`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setTextArea("");
      router.push("/dashboard/support");
    } catch (error) {
      console.log("Failed to fetch data", error.message);
    }
  };

  console.log(priority, "priority");

  return (
    <div>
      <div>
        <div className="px-7 mt-3 max-w-7xl mx-auto">
          <div
            className="hover:underline hover:cursor-pointer"
            onClick={() => router.push("/dashboard/support")}
          >
            ← Back
          </div>

          <div className="mt-5 border border-gray-300 rounded-md">
            <div className="border-b py-4 border-gray-300">
              <p className="text-lg font-semibold px-4">Create a new Ticket</p>
            </div>
            <div className="px-5 py-3">
              <p>Product/Service</p>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="border w-full border-gray-300 px-5 py-3 hover:cursor-pointer rounded-md mt-2"
              >
                {product.map((item, i) => (
                  <option key={i} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>

              <div className="flex gap-5 w-full mt-5">
                <div className="w-full">
                  <p>Category</p>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="border w-full border-gray-300 px-5 py-3 hover:cursor-pointer rounded-md mt-2"
                  >
                    {getCategoryValues(selectedProduct)?.map((item, i) => {
                      return (
                        <option key={i} value={item.value}>
                          {item.label}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="w-full">
                  <p>Priority</p>
                  <select
                    className="border w-full border-gray-300 px-5 py-3 hover:cursor-pointer rounded-md mt-2"
                    onChange={(e) => setPriority(e.target.value)}
                    value={priority}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {/* {test} */}
              {/* <div>
                <div>Product</div>
                <select
                  className="border"
                  value={testSelectedProduct}
                  onChange={(e) => setTestProduct(e.target.value)}
                >
                  {testProduct.map((item, i) => (
                    <option value={item.value} key={i}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <div>Category</div>
                <select
                  className="border"
                  value={selectedTestCategory}
                  onChange={(e) => setSelectedTestCategory(e.target.value)}
                >
                  {getTestCategoryValues(testSelectedProduct)?.map(
                    (item, i) => (
                      <option key={i} value={item.value}>
                        {item.label}
                      </option>
                    )
                  )}
                </select>
              </div> */}

              <div>
                <div className="mt-5">Message</div>
                <div className="mt-3 border border-gray-300 rounded-md">
                  <div className="w-full">
                    <div className="border-b py-7 px-3 border-gray-300"></div>
                    <textarea
                      type="textarea"
                      className="w-full focus:outline-none h-30 px-5 py-4"
                      placeholder="Type here..."
                      value={textAreaBox}
                      onChange={(e) => setTextArea(e.target.value)}
                    ></textarea>
                    <div className="border-t flex justify-end py-2 px-3 border-gray-300">
                      <button className="mr-4 hover:cursor-pointer hover:bg-gray-100 px-3 py-1  rounded-md">
                        Cancel
                      </button>
                      <button
                        className="bg-[#0a66c2] font-bold px-5 py-2 text-white rounded-md hover:bg-blue-900 hover:cursor-pointer"
                        onClick={() => handlePost()}
                      >
                        Create
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ticket;

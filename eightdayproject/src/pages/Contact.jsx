import React from "react";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { useState } from "react";



const Contact = () => {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Validation
  const validate = () => {
    let newErrors = {};
    if (!formData.firstName) newErrors.firstName = "This field is required.";
    if (!formData.lastName) newErrors.lastName = "This field is required.";
    if (!formData.email) newErrors.email = "This field is required.";
    if (!formData.message) newErrors.message = "This field is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted!");
      setFormData({ firstName: "", lastName: "", email: "", message: "" });
      setErrors({});
    }
  };

  return (
    <div className="mr-10 ml-10">
      <div className="bg-blue-100  relative ">
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.HqytxgaH9oN_0cbwvG8vWQHaF-?rs=1&pid=ImgDetMain&o=7&rm=3"
          className="h-100 w-full  object-contain"
        ></img>
        <p className="text-3xl absolute bottom-60 text-white font-bold left-130">
          Get In Touch <span>Message with us</span>
        </p>
      </div>

      <div className="mt-10 flex justify-between">
        <div className="w-[40%] relative top-40">
          <p className="text-2xl font-semibold">Contact Us</p>
          <p className="text-gray-600">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Repellendus, tenetur eum. Eum odio repellendus debitis, ad soluta
            recusandae minus temporibus?
          </p>
          <p className="text-gray-600 mt-3 flex">
            <FiMapPin className="mr-2" />
            <p> 123 Fifth Avenue, New York, Ny 10203</p>
          </p>
          <p className="text-gray-600 flex mt-2">
            <FiMail className="mr-2" />
            <p>contact@info.com</p>
          </p>
          <p className="text-gray-600 flex mt-2">
            <FiPhone className="mr-2" />
            <p> 8654543566</p>
          </p>
        </div>

        <div className="bg-pink-50 min-h-screen flex items-center justify-center ">
          <form
            onSubmit={handleSubmit}
            className="bg-pink-50 w-full max-w-2xl p-6"
          >
            {/* Name */}
            <label className="block font-semibold mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  placeholder="First"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className={`w-full border bg-white ${
                    errors.firstName ? "border-red-500" : "border-gray-300"
                  } p-2 rounded`}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Last"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className={`w-full border bg-white ${
                    errors.lastName ? "border-red-500" : "border-gray-300"
                  } p-2 rounded`}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <label className="block font-semibold mt-6 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={`w-full border bg-white ${
                errors.email ? "border-red-500" : "border-gray-300"
              } p-2 rounded`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}

            {/* Message */}
            <label className="block font-semibold mt-6 mb-2">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              rows="5"
              placeholder="Your message..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className={`w-full border bg-white ${
                errors.message ? "border-red-500" : "border-gray-300"
              } p-2 rounded`}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              className="mt-6 bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
            >
              SEND
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

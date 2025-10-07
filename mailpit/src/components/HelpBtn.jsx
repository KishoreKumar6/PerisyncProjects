import React, { useState } from "react";
import { ChevronDown, X } from "lucide-react";

const HelpModal = ({ helpModel, setHelpModel }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is HTML check?",
      answer:
        "HTML check analyzes your email or webpage HTML to detect potential issues, invalid tags, or rendering problems.",
    },
    {
      question: "How does it work?",
      answer:
        "It parses your HTML content and runs a series of validation and rendering checks against common standards and client rules.",
    },
    {
      question: "Is the final score accurate?",
      answer:
        "The score is based on automated analysis and gives a good indication, but may not reflect 100% of real-world results.",
    },
    {
      question: "What about invalid HTML?",
      answer:
        "Invalid or broken HTML can cause unpredictable behavior. The tool attempts to interpret and validate such code as best as possible.",
    },
  ];

  if (!helpModel) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg  w-full max-w-3xl mx-4">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-300 px-6 py-4">
          <h2 className="text-xl font-semibold">About HTML check</h2>
          <button
            onClick={() => setHelpModel(false)}
            className="text-gray-600 hover:text-black cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Accordion */}
        <div className="border mx-4 border-gray-300 rounded-lg my-3">
          {faqs.map((item, index) => (
            <div key={index} className="border-b last:border-none px-2  border-gray-300 transition-all duration-200">
              <button
                className="flex justify-between items-center w-full py-3 text-left font-medium transition-all duration-200 cursor-pointer "
                onClick={() => toggleAccordion(index)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`transform transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="py-3 text-gray-600 transition-all duration-200">{item.answer}</div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-300 px-6 py-3 ">
          <button
            onClick={() => setHelpModel(false)}
            className="bg-gray-800 hover:bg-gray-300 text-white hover:text-black cursor-pointer px-4 py-1.5 rounded-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;

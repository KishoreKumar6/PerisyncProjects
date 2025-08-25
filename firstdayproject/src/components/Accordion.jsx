import { useState } from "react";

const Accordion = () => {
  const faqs = [
    {
      question: "Can external visitors access a company site?",
      answer:
        "Yes, you can allow external visitors to view your company site by adjusting the site's sharing settings. You can make it public or invite specific people.",
    },
    {
      question: "Can I change the look and feel of my site?",
      answer:
        "Yes, Google Sites allows you to customize the theme, colors, fonts, and layout to match your brand or project style.",
    },
    {
      question: "Can I purchase a domain through Google?",
      answer:
        "Yes, you can purchase and register domains through Google Domains, and easily connect them to your Google Site.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-16 py-16">
      <h2 className="text-3xl font-semibold text-center text-gray-900 mb-8">
        Top questions about Sites
      </h2>
      <div className="max-w-3xl mx-auto space-y-10">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-200 pb-4 cursor-pointer"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="flex justify-between items-center w-full text-left text-lg font-medium text-gray-800"
            >
              {faq.question}
              <span className="text-blue-600">
                {openIndex === index ? "▲" : "▼"}
              </span>
            </button>
            {openIndex === index && (
              <p className="mt-3 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Accordion;

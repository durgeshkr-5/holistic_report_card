import React, { useState } from "react";

const faqs = [
  {
    question: "Is the HPC fully aligned with NEP 2020?",
    answer:
      "Yes. The system follows the NEP 2020 5+3+3+4 structure and supports 360° competency-based assessment."
  },
  {
    question: "Can schools customize evaluation parameters?",
    answer:
      "Absolutely. Schools can configure competencies, grading models, skill indicators, and assessment criteria."
  },
  {
    question: "Is teacher training required?",
    answer:
      "The platform is intuitive and teacher-friendly. Minimal onboarding is required, and we provide support documentation."
  },
  {
    question: "How secure is student data?",
    answer:
      "The system is cloud-based with enterprise-level encryption and secure access control."
  },
  {
    question: "Can reports be exported or printed?",
    answer:
      "Yes. Schools can generate downloadable PDF reports and share them digitally with parents."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="layout-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>
            Everything you need to know about implementing Holistic Progress
            Cards in your institution.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span>{activeIndex === index ? "-" : "+"}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
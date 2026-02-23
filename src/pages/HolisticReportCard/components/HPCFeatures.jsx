import React from "react";

const features = [
  {
    title: "Automated HPC Generation",
    description: "Generate NEP 2020 aligned holistic report cards instantly with zero manual effort."
  },
  {
    title: "Competency-Based Assessment",
    description: "Track cognitive, emotional, and skill-based development in a structured format."
  },
  {
    title: "Analytics & Insights",
    description: "Gain actionable insights into student growth patterns and performance trends."
  },
  {
    title: "Customizable Framework",
    description: "Configure stages, competencies, and grading models as per school needs."
  },
  {
    title: "Teacher-Friendly Interface",
    description: "Simple dashboard for teachers to evaluate and record progress seamlessly."
  },
  {
    title: "Secure & Cloud-Based",
    description: "Access reports anytime with enterprise-level data protection."
  }
];

const HPCFeatures = () => {
  return (
    <section id="features" className="features-section">
      <div className="layout-container">
        <div className="features-header">
          <h2>Why Schools Choose MyLeading Campus for HPC</h2>
          <p>
            A complete digital solution designed to simplify and strengthen
            holistic progress evaluation under NEP 2020.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{index + 1}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HPCFeatures;
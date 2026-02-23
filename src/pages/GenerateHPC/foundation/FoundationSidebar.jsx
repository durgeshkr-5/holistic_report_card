import React from "react";
import { useFoundation } from "./context/FoundationContext";

const steps = [
  { id: "general", label: "General Information" },
  { id: "attendance", label: "Attendance & Interests" },
  { id: "physical", label: "Physical Development" },
  { id: "socio", label: "Socio-emotional Development" },
  { id: "cognitive", label: "Cognitive Development" },
  { id: "language", label: "Language & Literacy" },
  { id: "aesthetic", label: "Aesthetic & Cultural" },
  { id: "learning", label: "Positive Learning Habits" },
  { id: "summary", label: "Annual Summary" },
  { id: "credits", label: "Credits & Review" }
];

const FoundationSidebar = () => {
  const { activeStep, setActiveStep } = useFoundation();

  return (
    <div className="foundation-sidebar">
      <h3 className="sidebar-title">Foundation Stage</h3>

      <ul>
        {steps.map(step => (
          <li
            key={step.id}
            className={activeStep === step.id ? "active" : ""}
            onClick={() => setActiveStep(step.id)}
          >
            {step.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FoundationSidebar;
import React from "react";
import StageCard from "./StageCard";
import foundationImg from "../../../assets/images/foundation.jpg";
import preparatoryImg from "../../../assets/images/preparatory.jpg";
import middleImg from "../../../assets/images/middle.jpg";
import secondaryImg from "../../../assets/images/secondary.jpg";

const stages = [
  {
    id: "foundation",
    number: "01",
    title: "Foundation Stage (3–8 Years)",
    description:
      "Focuses on foundational literacy, numeracy, play-based learning, and socio-emotional development.",
    highlights: [
      "Activity-based assessment",
      "Literacy & Numeracy tracking",
      "Motor skill development",
      "Holistic evaluation"
    ],
    image: foundationImg
  },
  {
    id: "preparatory",
    number: "02",
    title: "Preparatory Stage (8–11 Years)",
    description:
      "Introduces structured learning, competency evaluation, and discovery-based pedagogy.",
    highlights: [
      "Competency-based grading",
      "Conceptual understanding",
      "Continuous assessment",
      "Student participation tracking"
    ],
    image: preparatoryImg
  },
  {
    id: "middle",
    number: "03",
    title: "Middle Stage (11–14 Years)",
    description:
      "Focus on analytical thinking, multidisciplinary learning, and skill-based performance tracking.",
    highlights: [
      "Critical thinking metrics",
      "Subject integration",
      "Skill development monitoring",
      "Performance analytics"
    ],
    image: middleImg
  },
  {
    id: "secondary",
    number: "04",
    title: "Secondary Stage (14–18 Years)",
    description:
      "Flexible subject choices, career readiness evaluation, and in-depth academic tracking.",
    highlights: [
      "Career-oriented metrics",
      "Elective tracking",
      "Academic depth evaluation",
      "Advanced performance reports"
    ],
    image: secondaryImg
  }
];

const HPCStages = () => {
  return (
    <section id="stages" className="stages-section">
      <div className="layout-container">
        <div className="stages-header">
          <h2>Holistic Progress Card Stages</h2>
          <p>
            Designed according to NEP 2020’s 5+3+3+4 structure to ensure
            comprehensive student evaluation at every stage.
          </p>
        </div>

        {stages.map((stage, index) => (
          <StageCard
            key={stage.id}
            stage={stage}
            reverse={index % 2 !== 0}
          />
        ))}
      </div>
    </section>
  );
};

export default HPCStages;
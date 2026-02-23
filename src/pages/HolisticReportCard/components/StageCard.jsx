import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LeadCaptureModal from "../../../components/common/LeadCaptureModal";

const StageCard = ({ stage, reverse }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className={`stage-row ${reverse ? "reverse" : ""}`}>

        <div className="stage-image">
          <img src={stage.image} alt={stage.title} />
        </div>

        <div className="stage-content">
          <div className="stage-number">{stage.number}</div>

          <h3>{stage.title}</h3>

          <p className="stage-description">
            {stage.description}
          </p>

          <ul className="stage-highlights">
            {stage.highlights.map((item, i) => (
              <li key={i}>✓ {item}</li>
            ))}
          </ul>

          <div className="stage-buttons">
            <button
              className="generate-btn"
              onClick={() =>
                navigate(`/generate-hpc/${stage.id}`)
              }
            >
              Generate HPC Report
            </button>

            <button
              className="download-btn"
              onClick={() => setIsModalOpen(true)}
            >
              Download Sample Report
            </button>
          </div>
        </div>

      </div>

      <LeadCaptureModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        stageTitle={stage.title}
      />
    </>
  );
};

export default StageCard;
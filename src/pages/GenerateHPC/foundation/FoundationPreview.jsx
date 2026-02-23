import React from "react";

const FoundationPreview = () => {
  return (
    <div className="report-preview">
      <div className="report-header">
        <div>
          <h2 className="company-name">MyLeading Campus</h2>
          <p className="report-title">Holistic Progress Card</p>
        </div>
        <div className="report-badge">Foundation Stage</div>
      </div>

      <div className="report-student-info">
        <p>
          <strong>Student Name:</strong> Aarav Sharma
        </p>
        <p>
          <strong>Age:</strong> 5 Years
        </p>
        <p>
          <strong>Academic Year:</strong> 2024-25
        </p>
      </div>

      <div className="report-section">
        <h4>Foundational Literacy</h4>
        <div className="score-bar">
          <div className="score-fill" style={{ width: "75%" }} />
        </div>
      </div>

      <div className="report-section">
        <h4>Socio-emotional Development</h4>
        <div className="score-bar">
          <div className="score-fill" style={{ width: "60%" }} />
        </div>
      </div>

      <div className="report-footer">
        <p>Class Teacher Signature __________</p>
      </div>
    </div>
  );
};

export default FoundationPreview;

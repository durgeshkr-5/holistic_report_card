import React, { useState } from "react";
import "./leadCaptureModal.scss";

const LeadCaptureModal = ({ isOpen, onClose, stageTitle }) => {
  const [formData, setFormData] = useState({
    schoolName: "",
    contactPerson: "",
    email: "",
    phone: "",
    city: "",
    studentStrength: "",
    message: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const leads = JSON.parse(localStorage.getItem("hpc_leads")) || [];

    leads.push({
      stage: stageTitle,
      ...formData,
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("hpc_leads", JSON.stringify(leads));

    // Simulate download
    const link = document.createElement("a");
    link.href = "/sample-report.pdf";
    link.download = "HPC-Sample-Report.pdf";
    link.click();

    alert("Sample Report Downloaded Successfully!");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h3>Download Sample Report</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <p className="modal-subtitle">
          Enter your school details to receive the HPC sample report.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              name="schoolName"
              placeholder="School / College Name *"
              required
              onChange={handleChange}
            />
            <input
              type="text"
              name="contactPerson"
              placeholder="Contact Person Name *"
              required
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Official Email *"
              required
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number *"
              required
              onChange={handleChange}
            />
            <input
              type="text"
              name="city"
              placeholder="City *"
              required
              onChange={handleChange}
            />
            <input
              type="number"
              name="studentStrength"
              placeholder="Total Students"
              onChange={handleChange}
            />

            <textarea
              className="full-width"
              name="message"
              rows="3"
              placeholder="Optional Message"
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit & Download
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadCaptureModal;

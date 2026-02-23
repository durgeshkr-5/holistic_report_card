import React, { useState } from "react";

const HPCDemo = () => {
  const [formData, setFormData] = useState({
    schoolName: "",
    contactName: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Demo Request:", formData);
    alert("Demo request submitted successfully!");
  };

  return (
    <section id="demo" className="demo-section">
      <div className="layout-container demo-wrapper">

        {/* Left Preview */}
        <div className="demo-preview">
          <div className="preview-card">
            <h3>Live HPC Dashboard Preview</h3>
            <p>
              See how holistic progress reports are generated, evaluated,
              and analyzed inside the platform.
            </p>
            <div className="preview-mock">
              HPC Report Preview UI
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="demo-form">
          <h2>Book a Free School Demo</h2>
          <p>Schedule a walkthrough of NEP 2020 aligned HPC software.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="schoolName"
              placeholder="School Name"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="contactName"
              placeholder="Contact Person"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Official Email"
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              required
            />
            <button type="submit">Request Demo</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default HPCDemo;
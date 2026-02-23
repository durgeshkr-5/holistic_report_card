/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from "react";

const AboutHPC = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="layout-container">
        <div className="about-wrapper">

          <div className="about-left">
            <span className="section-tag">NEP 2020 Framework</span>
            <h2>
              What is <span>Holistic Progress Card (HPC)</span>?
            </h2>
            <p>
              The Holistic Progress Card introduced under NEP 2020
              focuses on 360° competency-based student assessment.
              It moves beyond traditional marksheets and evaluates
              cognitive, social, emotional, and skill-based growth.
            </p>
            <p>
              MyLeading Campus enables schools to digitally generate,
              manage, and analyze NEP-aligned holistic report cards
              with complete automation and actionable insights.
            </p>
          </div>

          <div className="about-right">
            <div className={`stat-card ${visible ? "show" : ""}`}>
              <h3>360°</h3>
              <p>Comprehensive Assessment</p>
            </div>

            <div className={`stat-card ${visible ? "show" : ""}`}>
              <h3>NEP 2020</h3>
              <p>Aligned Framework</p>
            </div>

            <div className={`stat-card ${visible ? "show" : ""}`}>
              <h3>4 Stages</h3>
              <p>Structured Development</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHPC;
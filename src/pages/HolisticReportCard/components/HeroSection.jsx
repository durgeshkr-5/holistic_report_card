import React from "react";
import { Button } from "antd";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="layout-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1>
              Holistic Report Card Software <br />
              for NEP 2020 Schools
            </h1>

            <p>
              Transform traditional marksheets into 360° competency-based
              student progress reports with MyLeading Campus.
            </p>

            <div className="hero-buttons">
              <Button size="large" type="primary">
                Generate Sample
              </Button>

              <Button size="large" className="secondary-btn">
                Book School Demo
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hero-image"
          >
            <img
              src="https://images.pexels.com/photos/3231359/pexels-photo-3231359.jpeg"
              alt="School Students"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

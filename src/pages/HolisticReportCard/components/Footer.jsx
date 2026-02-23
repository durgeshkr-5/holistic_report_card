import React from "react";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="layout-container footer-wrapper">

        <div className="footer-left">
          <h3>MyLeading Campus</h3>
          <p>
            Empowering schools with NEP 2020 aligned
            Holistic Progress Card solutions.
          </p>
        </div>

        <div className="footer-right">
          <p>© {new Date().getFullYear()} MyLeading Campus</p>
          <p>All Rights Reserved</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect } from "react";
import { Button, Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { Link } from "react-scroll";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`hpc-navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="layout-container nav-container">
        {/* Logo */}
        <div className="logo">
          <span className="logo-highlight">MyLeading</span> Campus
        </div>

        {/* Desktop Menu */}
        <nav className="nav-links desktop-menu">
          <Link to="about" smooth duration={500} offset={-80}>
            About
          </Link>
          <Link to="stages" smooth duration={500} offset={-80}>
            Stages
          </Link>
          <Link to="features" smooth duration={500} offset={-80}>
            Features
          </Link>
          <Link to="demo" smooth duration={500} offset={-80}>
            Demo
          </Link>
          <Link to="faq" smooth duration={500} offset={-80}>
            FAQ
          </Link>

          <Button className="nav-cta">Request Demo</Button>
        </nav>

        {/* Mobile Hamburger */}
        <div className="mobile-menu">
          <MenuOutlined onClick={() => setOpen(true)} />
        </div>

        {/* Drawer for Mobile */}
        <Drawer
          placement="right"
          open={open}
          onClose={() => setOpen(false)}
          bodyStyle={{ paddingTop: 40 }}
        >
          <div className="mobile-links">
            <Link
              to="about"
              smooth
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              About
            </Link>
            <Link
              to="stages"
              smooth
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Stages
            </Link>
            <Link
              to="features"
              smooth
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Features
            </Link>
            <Link
              to="demo"
              smooth
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              Demo
            </Link>
            <Link
              to="faq"
              smooth
              duration={500}
              offset={-80}
              onClick={() => setOpen(false)}
            >
              FAQ
            </Link>

            <Button
              type="primary"
              style={{ marginTop: 30 }}
              onClick={() => setOpen(false)}
            >
              Request Demo
            </Button>
          </div>
        </Drawer>
      </div>
    </header>
  );
};

export default Navigation;
import React from 'react';
import { motion } from 'framer-motion';
import { HardHat, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="navbar"
    >
      <div className="container nav-content">
        <div className="logo">
          <HardHat size={32} className="accent-icon" />
          <span className="logo-text">VMM STRUCTURAL</span>
        </div>
        <ul className="nav-links">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-cta">
          <a href="#contact" className="btn-primary">Build With Us</a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

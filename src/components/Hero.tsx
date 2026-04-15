import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Clock, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text"
        >
          <span className="badge">VMM Structural Solutions</span>
          <h1>We Build The <br/><span className="highlight">Future Infrastructure</span></h1>
          <p>Precision-engineered structural solutions for the most demanding projects. We specialize in heavy-duty foundations and complex commercial developments.</p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">Our Projects <ChevronRight size={20} /></a>
            <a href="#contact" className="btn-outline">Start Inquiry</a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-stats"
        >
          <div className="stat-card">
            <ShieldCheck size={40} className="accent-icon" />
            <h3>High Precision</h3>
            <p>Advanced Engineering</p>
          </div>
          <div className="stat-card">
            <Clock size={40} className="accent-icon" />
            <h3>Rapid Build</h3>
            <p>Efficient Execution</p>
          </div>
          <div className="stat-card">
            <LayoutDashboard size={40} className="accent-icon" />
            <h3>Large Scale</h3>
            <p>Commercial Expertise</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

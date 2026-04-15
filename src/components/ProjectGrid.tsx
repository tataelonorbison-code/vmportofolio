import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projectsData from '../data/projects.json';
import { X, PlayCircle } from 'lucide-react';

const ProjectGrid = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', ...new Set(projectsData.projects.map(p => p.category))];
  
  const filteredProjects = filter === 'All' 
    ? projectsData.projects 
    : projectsData.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section container">
      <div className="section-header">
        <h2>Our Portfolio</h2>
        <div className="filter-bar">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={filter === cat ? 'active' : ''}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="project-grid">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-img">
                <img src={project.thumbnail} alt={project.title} />
                <div className="project-badge">{project.category}</div>
                {project.video && <div className="video-icon"><PlayCircle size={32} /></div>}
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="modal-content"
              onClick={e => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setSelectedProject(null)}><X size={24} /></button>
              
              <div className="modal-body">
                <div className="modal-media">
                  {selectedProject.video ? (
                    <video controls autoPlay className="main-media">
                      <source src={selectedProject.video} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img src={selectedProject.images[0]} alt={selectedProject.title} className="main-media" />
                  )}
                  <div className="image-gallery">
                    {selectedProject.images.map((img, idx) => (
                      <img key={idx} src={img} alt={`${selectedProject.title} ${idx}`} />
                    ))}
                  </div>
                </div>
                
                <div className="modal-text">
                  <span className="modal-category">{selectedProject.category}</span>
                  <h2>{selectedProject.title}</h2>
                  <p className="long-description">{selectedProject.longDescription}</p>
                  <div className="project-features">
                    <div className="feature-item">
                      <strong>Client Satisfaction</strong>
                      <span>99.9% Positive</span>
                    </div>
                    <div className="feature-item">
                      <strong>Completion Time</strong>
                      <span>Ahead of Schedule</span>
                    </div>
                  </div>
                  <button className="btn-primary" style={{marginTop: '2rem'}}>Inquire About Similar Project</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectGrid;

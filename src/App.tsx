import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <ProjectGrid />
        <Contact />
      </main>
      <footer>
        <div className="container footer-content">
          <p>&copy; {new Date().getFullYear()} VMM Structural Solutions. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

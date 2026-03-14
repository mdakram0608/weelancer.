import React, { useState, useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <div className="logo">Weelancer<span className="text-gradient">.</span></div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#projects">Work</a>
            <a href="#contact" className="btn btn-primary btn-sm">Let's Talk</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Services />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Weelancer Portfolio. Built with React.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

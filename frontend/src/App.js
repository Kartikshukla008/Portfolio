import React, { useEffect, useState } from 'react';
import axios from 'axios';

import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [resume, setResume] = useState(null);
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    // Load theme from localStorage or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
  }, []);
  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };
  useEffect(() => {
    // Update body class for background color
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/resume')
      .then(res => setResume(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!resume) return <div style={{textAlign: 'center', marginTop: '2rem'}}>Loading...</div>;

  return (
     <div className={`app-container ${theme}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <About summary={resume.professional_summary} contact={resume.contact} />
        <Skills skills={resume.technical_skills} />
        <Experience experience={resume.experience} education={resume.education} />
        <Projects projects={resume.projects} />
        <Contact />
      </main>
    </div>
  );
}

export default App;
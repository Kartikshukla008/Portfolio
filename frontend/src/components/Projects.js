import React from 'react';

const Projects = ({ projects }) => {
  return (
    <section id="projects" style={styles.section}>
      <h2 className="centered">PROJECTS</h2>
      {projects.map((project, idx) => (
        <div key={idx} style={styles.projectBlock}>
          <h3 className="centered">{project.name}</h3>
          <p><strong className="centered">Tech Stack:</strong> {project.tech_stack.join(', ')}</p>
          <ul>
            {project.description.map((desc, i) => <li key={i}>{desc}</li>)}
          </ul>
        </div>
      ))}
    </section>
    
  );
};

const styles = {
  section: {
    padding: '2rem 3rem',
    maxWidth: '900px',
    margin: '2rem auto',
    color: '#fef7f7ff'
  },
  projectBlock: {
    marginBottom: '1.5rem',
    backgroundColor: '#080808ff',
    padding: '1rem',
    borderRadius: '8px'
  }
};

export default Projects;
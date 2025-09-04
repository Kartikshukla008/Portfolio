import React from 'react';

const About = ({ summary, contact }) => {
  return (
    <section id="about" style={styles.section}>
      <p>{summary}</p>

       <a href="/KARTIK_2025.pdf" download>
          Download Resume (PDF)
    </a>


      <h3>Contact</h3>
      <ul>
        <li>Phone: {contact.phone}</li>
        <li>Email: <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
        <li>LinkedIn: <a href={contact.linkedin} target="_blank" rel="noreferrer">{contact.linkedin}</a></li>
        <li>GitHub: <a href={contact.github} target="_blank" rel="noreferrer">{contact.github}</a></li>
      </ul>
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem 3rem',
    backgroundColor: '#0c0c0cff',
    borderRadius: '8px',
    margin: '2rem auto',
    maxWidth: '900px',
    color: '#fef7f7ff'
  }
};

export default About;
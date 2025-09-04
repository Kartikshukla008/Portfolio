import React from 'react';

const Experience = ({ experience, education }) => {
  return (
    <section id="experience" style={styles.section}>
      <h2 className="centered">EXPERIENCE</h2>
      {experience.map((exp, idx) => (
        <div key={idx} style={styles.expBlock}>
          <h3>{exp.title} - {exp.company}</h3>
          <p><em>{exp.duration}</em></p>
          <ul>
            {exp.details.map((detail, i) => <li key={i}>{detail}</li>)}
          </ul>
        </div>
      ))}

      <h2 className="centered">EDUCATION</h2>
      <div style={styles.expBlock}>
        <h3>{education.degree}</h3>
        <p>{education.university}</p>
        <p><em>{education.duration}</em></p>
        <p>CGPA: {education.cgpa}</p>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem 3rem',
    maxWidth: '900px',
    margin: '2rem auto',
    backgroundColor: '#060606ff',
    borderRadius: '8px',
    color: '#fef7f7ff'
  },
  expBlock: {
    marginBottom: '1.5rem'
  }
};

export default Experience;
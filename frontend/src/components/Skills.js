import React from 'react';
import { FaPython, FaJava, FaReact, FaAws,  FaGithub } from 'react-icons/fa';
import { SiJavascript, SiDjango, SiPostgresql, SiMysql,  SiPostman } from 'react-icons/si';

const skillIconMap = {
  Python: <FaPython color="#3776AB" size={100} />,
  JavaScript: <SiJavascript color="#F7DF1E" size={100} />,
  Java: <FaJava color="#007396" size={100} />,
  Django: <SiDjango color="#092E20" size={100} />,
  "React.js": <FaReact color="#61DAFB" size={100} />,
  PostgreSQL: <SiPostgresql color="#336791" size={100} />,
  MySQL: <SiMysql color="#4479A1" size={100} />,
  Postman: <SiPostman color="#61DAFB" size={100} />,
  "AWS (EC2, S3, IAM - basic exposure)": <FaAws color="#FF9900" size={100} />,
  "Git, GitHub, GitHub Actions": <FaGithub color="#F05032" size={100} />,
};

const Skills = ({ skills }) => {
  return (
    <section id="skills" style={styles.section}>
      <h2 className="centered">TECHNICAL SKILLS</h2>
      <div style={styles.grid}>
        {skills.map((skill, idx) => (
          <div key={idx} style={styles.skillCard} title={skill}>
            <div style={styles.icon}>
              {skillIconMap[skill] || <span style={styles.fallbackIcon}>🔧</span>}
            </div>
            <p style={styles.skillName}>{skill}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem 3rem',
    maxWidth: '900px',
    margin: '2rem auto',
    textAlign: 'center',
    color: '#fef7f7ff'
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '1.5rem',
    marginTop: '1rem'
  },
  skillCard: {
    width: '200px',
    height: '200px',
    backgroundColor: '#0c0c0cff',
    borderRadius: '12px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'default',
    transition: 'transform 0.2s',
  },
  icon: {
    marginBottom: '0.5rem'
  },
  skillName: {
    fontWeight: '600',
    fontSize: '0.9rem',
    color: '#fef7f7ff'
  },
  fallbackIcon: {
    fontSize: '2rem'
  }
};

export default Skills;
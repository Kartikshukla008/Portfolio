import React from 'react';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav style={{...styles.nav, backgroundColor: theme === 'light' ? '#121212' : '#da2b2bff'}}>
      <h1 style={{color: '#f6f6f6ff'}}>Kartik Shukla</h1>
      <div>
        <a href="#about" style={styles.link}>About</a>
        <a href="#skills" style={styles.link}>Skills</a>
        <a href="#experience" style={styles.link}>Experience</a>
        <a href="#projects" style={styles.link}>Projects</a>
        <a href="#contact" style={styles.link}>Contact</a>
        <button onClick={toggleTheme} style={styles.toggleBtn} aria-label="Toggle Dark/Light Mode">
          {theme === 'light' ? '🌙' : '☀️'}
          </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 3rem',
    backgroundColor: '#da2b2bff',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  link: {
    color: 'white',
    marginLeft: '1.5rem',
    textDecoration: 'none',
    fontWeight: 'bold'
  },
   toggleBtn: {
    marginLeft: '1.5rem',
    fontSize: '1.2rem',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#61dafb',
    outline: 'none'
  }
};

export default Navbar;
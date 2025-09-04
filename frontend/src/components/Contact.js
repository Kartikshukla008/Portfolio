import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [responseMsg, setResponseMsg] = useState('');

  const handleChange = e => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/contact', formData);
      setResponseMsg(res.data.message);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setResponseMsg('Failed to send message. Please try again later.');
    }
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 className="centered">CONTACT ME </h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>Send</button>
      </form>
      {responseMsg && <p>{responseMsg}</p>}
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem 3rem',
    maxWidth: '600px',
    margin: '2rem auto',
    backgroundColor: '#080808ff',
    borderRadius: '8px',
    color: '#fef7f7ff'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    marginBottom: '1rem',
    padding: '0.75rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc'
  },
  textarea: {
    marginBottom: '1rem',
    padding: '0.75rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    resize: 'vertical'
  },
  button: {
    padding: '0.75rem',
    fontSize: '1rem',
    backgroundColor: '#da2b2bff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    color: '#fef7f7ff'
  }
};

export default Contact;
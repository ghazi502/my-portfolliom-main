// pages/contact.js
import Layout from '../components/Layout';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Layout>
      <section style={{ maxWidth: '600px', margin: '50px auto' }}>
        <h1>Contact Me</h1>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label>Name:</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label>Message:</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" style={{ width: '100%', padding: '8px' }}></textarea>
          </div>
          <button type="submit" style={{ padding: '10px 20px' }}>Send Message</button>
        </form>
      </section>
    </Layout>
  );
}



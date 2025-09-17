import React, { useState } from 'react';
import './Support.css';  // Import the CSS file
import Navbar from './Navbar';

const Support = () => {
  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => setSidebar(!sidebar);

  return (
    <div className="support-container">
      <div className="header">
        <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>Support</h1>
      </div>

      <div className="support-content">
        <div className="contact-details">
          <h2>Contact Details</h2>
          <div className="contact-item">
            <h3>Email:</h3>
            <p>support@example.com</p>
          </div>

          <div className="contact-item">
            <h3>Phone:</h3>
            <p>(123) 456-7890</p>
          </div>

          <div className="contact-item">
            <h3>Address:</h3>
            <p>123 Support Street, Springfield, IL 62701</p>
          </div>
        </div>

        <div className="grievance">
          <h2>Grievance</h2>
          <p>If you have any issues, please submit a grievance form and our support team will get back to you as soon as possible. Your concerns are important to us!</p>
          <form>
            <div className="form-group">
              <label htmlFor="grievance-description">Describe your grievance:</label>
              <textarea id="grievance-description" rows="4" placeholder="Please provide details..." required></textarea>
            </div>
            <button type="submit" className="submit-btn">Submit Grievance</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Support;

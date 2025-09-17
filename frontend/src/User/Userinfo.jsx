import React, { useState } from 'react';
import './Userinfo.css'; // Import the CSS file

const Userinfo = () => {
  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => setSidebar(!sidebar);

  return (
    <div className="Userinfo-container">
      <div className="Userinfo-header">
        <h1 className="Userinfo-header-box">User Information</h1>
      </div>

      <div className="Userinfo-section">
        <div className="Userinfo-container Userinfo-big">
          <h2 className="Userinfo-header-box">Personal Information</h2>
          <div className="Userinfo-content">
            <div className="Userinfo-profile-picture">
              <img src="https://via.placeholder.com/150" alt="Profile" />
            </div>

            <div className="Userinfo-details">
              <div className="Userinfo-item">
                <h3>Name:</h3>
                <p>John Doe</p>
              </div>

              <div className="Userinfo-item">
                <h3>Email:</h3>
                <p>johndoe@example.com</p>
              </div>

              <div className="Userinfo-item">
                <h3>Phone:</h3>
                <p>(123) 456-7890</p>
              </div>

              <div className="Userinfo-item">
                <h3>Address:</h3>
                <p>123 Main Street, Springfield, IL 62701</p>
              </div>

              <div className="Userinfo-item">
                <h3>D.O.B:</h3>
                <p>January 1, 1990</p>
              </div>
            </div>
          </div>
        </div>

        <div className="Userinfo-support-container">
          <h2 className="Userinfo-header-box">Support</h2>
          <div className="Userinfo-support-content">
            <div className="Userinfo-contact-details">
              <h3>Contact Details</h3>
              <div className="Userinfo-contact-item">
                <h3>Email:</h3>
                <p>support@example.com</p>
              </div>
            </div>

            <div className="Userinfo-grievance">
              <h3>Grievance</h3>
              <p>If you have any issues, please submit a grievance form and our support team will get back to you as soon as possible. Your concerns are important to us!</p>
              <form>
                <div className="Userinfo-form-group">
                  <label htmlFor="grievance-description">Describe your grievance:</label>
                  <textarea id="grievance-description" rows="4" placeholder="Please provide details..." required></textarea>
                </div>
                <button type="submit" className="Userinfo-submit-btn">Submit Grievance</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Userinfo;

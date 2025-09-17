import React, { useState } from 'react';

import './Info.css';  // Import the CSS file
import Navbar from './Navbar';

const Info = () => {
  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => setSidebar(!sidebar);


  return (
    <div className="info-container">
      <div className="header">
      <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>Personal Information</h1>
      </div>

      <div className="info-content">
        <div className="profile-picture">
          <img src="https://via.placeholder.com/150" alt="Profile" />
        </div>

        <div className="info-details">
          <div className="info-item">
            <h3>Name:</h3>
            <p>Sanjayram A M</p>
          </div>

          <div className="info-item">
            <h3>Email:</h3>
            <p>Sanjayram@example.com</p>
          </div>

          <div className="info-item">
            <h3>Phone:</h3>
            <p>1234567890</p>
          </div>

          <div className="info-item">
            <h3>Address:</h3>
            <p>123 Main Street, Springfield, IL 62701</p>
          </div>

          <div className="info-item">
            <h3>D.O.B:</h3>
            <p>January 1, 1990</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;

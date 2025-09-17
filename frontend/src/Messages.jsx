import React, { useState } from 'react';
import './Messages.css';  // Import the CSS file
import Navbar from './Navbar';
const Messages = () => {
  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => setSidebar(!sidebar);

  return (
    <div className="messages-container">
      <div className="header">
      <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>IMPORTANT MESSAGES</h1>
      </div>

      <div className="messages-content">
        <div className="message">
          <h3>Message Title 1</h3>
          <p>This is the content of the first important message. Make sure to take note of this.</p>
        </div>

        <div className="message">
          <h3>Message Title 2</h3>
          <p>This is the content of the second important message. Additional details can be added here.</p>
        </div>

        <div className="message">
          <h3>Message Title 3</h3>
          <p>This is the content of the third important message. Keep this in mind.</p>
        </div>

        <div className="message">
          <h3>Message Title 4</h3>
          <p>This is the content of the fourth important message. More information goes here.</p>
        </div>

        <div className="message">
          <h3>Message Title 5</h3>
          <p>This is the content of the fifth important message. Make sure to read this carefully.</p>
        </div>
      </div>
    </div>
  );
};

export default Messages;

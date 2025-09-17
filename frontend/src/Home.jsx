import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import Navbar from './Navbar';

function Home() {
  const [sidebar, setSidebar] = useState(false);
  const [soldItems, setSoldItems] = useState([]);
  const [stockData, setStockData] = useState([]);

  // Fetch sold items
  useEffect(() => {
    fetch('http://localhost:5000/solditems')
      .then((response) => response.json())
      .then((data) => {
        console.log('Fetched Sold Items:', data); // Debugging
        setSoldItems(data);
      })
      .catch((error) => console.error('Error fetching sold items:', error));
  }, []);

  // Fetch stock data
  useEffect(() => {
    fetch('http://localhost:5000/items') // Adjust URL if necessary
      .then((response) => response.json())
      .then((data) => setStockData(data))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  // Toggle modal visibility
  const toggleModal = () => {
    const modal = document.querySelector('.home-modal');
    if (modal) {
      modal.classList.toggle('show');
    }
  };

  // Toggle sidebar visibility
  const toggleSidebar = () => setSidebar(!sidebar);

  // Show only the first 6 items in each table
  const recentPurchases = stockData.slice(0, 5);
  const recentSoldItems = soldItems.slice(0, 5);

  return (
    <div className="home-main-content">
      <div className="home-header">
        <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>INVENTORY SYSTEM</h1>
      </div>

      <div className="home-purchases-sold-container">
        {/* Recent Purchases Section */}
        <div id="home-recent-purchases" className="home-recent-purchases">
          <h3>RECENT PURCHASES</h3>
          <table className="stock-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Date of Arrival</th>
              </tr>
            </thead>
            <tbody>
              {recentPurchases.map((item, index) => (
                <tr key={index}>
                  <td>{item.itemName}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="home-bottom-buttons">
            <Link to="/Add">
              <button id="home-add-new-items">Add New Purchase Items</button>
            </Link>
          </div>
        </div>

        {/* Sold Items Section */}
        <div id="home-sold-items" className="home-sold-items">
          <h3>SOLD ITEMS</h3>
          <table className="stock-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity Sold</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {recentSoldItems.map((item, index) => (
                <tr key={index}>
                  <td>{item.itemName}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="home-bottom-buttons">
            <Link to="/Astock">
              <button id="home-available-stock">To Check Available Stock</button>
            </Link>
          </div>
        </div>
      </div>

      {/* Important Messages Section */}
      <div
        id="home-important-messages"
        className="home-important-messages"
        onClick={toggleModal}
      >
        <h3>Important Messages</h3>
        <div className="home-messages-box">
          <p>Message 1</p>
          <p>Message 2</p>
          <p>Message 3</p>
        </div>
      </div>

      {/* Modal */}
      <div className="home-modal">
        <div className="home-modal-content">
          <span className="home-modal-close" onClick={toggleModal}>
            &times;
          </span>
          <h3>Important Messages</h3>
          <p>Message 1: Details about this message.</p>
          <p>Message 2: Further information here.</p>
          <p>Message 3: More updates or alerts.</p>
        </div>
      </div>

      {/* Daily Report Section */}
      <div id="home-daily-report" className="home-daily-report">
        <h3>Daily Report</h3>
        <p>Total no of Items Sold: {soldItems.length}</p>
        <p>Cost: {soldItems.reduce((total, item) => total + item.price * item.quantity, 0)}</p>
        <p>Total no of Items Bought: {stockData.length}</p>
        <p>Cost: {stockData.reduce((total, item) => total + item.price * item.quantity, 0)}</p>
      </div>
    </div>
  );
}

export default Home;
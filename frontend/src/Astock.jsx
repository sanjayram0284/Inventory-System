import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import './Astock.css';

const Astock = () => {
  const [sidebar, setSidebar] = useState(false);
  const [stockData, setStockData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/items') // Adjust URL if necessary
      .then(response => response.json())
      .then(data => setStockData(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const toggleSidebar = () => setSidebar(!sidebar);

  return (
    <div className="astock-container">
      <div className="header">
        <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>AVAILABLE STOCK</h1>
      </div>
      <div className="main-content">
        <div className="astock-search">
          <input 
            type="text" 
            placeholder="Search items..." 
            className="recent-purchase-search-input"
          />
          <button className="recent-purchase-search-button">Search</button>
        </div>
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
            {stockData.map((item, index) => (
              <tr key={index}>
                <td>{item.itemName}</td>
                <td>{item.quantity}</td>
                <td>${item.price}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Astock;

import React, { useState, useEffect } from 'react';
import './Recentpurchase.css';
import Navbar from './Navbar';

const Recentpurchase = () => {
  const [sidebar, setSidebar] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch('http://localhost:5000/items')
      .then((response) => response.json())
      .then((data) => setPurchasedItems(data))
      .catch((error) => console.error('Error fetching purchased items:', error));
  }, []);

  const toggleSidebar = () => setSidebar(!sidebar);

  // Filter items based on search input
  const filteredItems = purchasedItems.filter(item =>
    item.itemName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="recentpurchase-container">
      <div className="header">
        <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>PURCHASED ITEMS</h1>
      </div>

      <div className="main-content">
        <div className="recent-purchase-search">
          <input
            type="text"
            placeholder="Search items..."
            className="recent-purchase-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="recent-purchase-search-button">Search</button>
        </div>

        <table className="purchased-table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Date of Purchase</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, index) => (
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

export default Recentpurchase;

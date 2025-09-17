import React, { useState, useEffect } from 'react';
import './Solditems.css';
import Navbar from './Navbar';

const Solditems = () => {
  const [sidebar, setSidebar] = useState(false);
  const [soldItems, setSoldItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch('http://localhost:5000/solditems')
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetched Sold Items:", data); // Debugging
        setSoldItems(data);
      })
      .catch((error) => console.error('Error fetching sold items:', error));
  }, []);

  const toggleSidebar = () => setSidebar(!sidebar);

  // Filter items based on search input
  const filteredItems = soldItems.filter(item =>
    item.itemName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="solditems-container">
      <div className="header">
        <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>SOLD ITEMS</h1>
      </div>

      <div className="main-content">
        <div className="solditems-search">
          <input
            type="text"
            placeholder="Search items..."
            className="recent-purchase-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="recent-purchase-search-button">Search</button>
        </div>

        <table className="sold-table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Quantity Sold</th>
              <th>Price</th>
              <th>Date of Sale</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, index) => (
              <tr key={index}>
                <td>{item.itemName || "N/A"}</td>
                <td>{item.quantity || "N/A"}</td>
                <td>${item.price || "N/A"}</td>
                <td>{item.dateSold ? new Date(item.dateSold).toLocaleDateString() : "N/A"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Solditems;

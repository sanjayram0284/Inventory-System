import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Add.css';  // Import CSS file
import Navbar from './Navbar';
import Vertical from './User/Vertical';

const Add = () => {
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [date, setDate] = useState('');
  const [items, setItems] = useState([]);
  const [sidebar, setSidebar] = useState(false);
  
  const toggleSidebar = () => setSidebar(!sidebar);

  // Fetch items from MongoDB
  useEffect(() => {
    axios.get("http://localhost:5000/items")
      .then(response => setItems(response.data))
      .catch(error => console.error("Error fetching items:", error));
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newItem = { itemName, quantity, price, date };

    try {
      const response = await axios.post("http://localhost:5000/items", newItem);
      console.log("Item Added:", response.data);
      alert("Item added successfully!");
      
      // Clear input fields
      setItemName("");
      setQuantity("");
      setPrice("");
      setDate("");

      // Refresh item list
      setItems([...items, response.data]);
    } catch (error) {
      console.error("Error adding item:", error);
      alert("Failed to add item.");
    }
  };

  return (
    <>
      <div className="add-container">
        <div className="header">
          <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
          <h1>Add Item</h1>
        </div>

        <div className="form-content">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="itemName">Item Name</label>
              <input
                type="text"
                id="itemName"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="Enter item name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity</label>
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Enter quantity"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price</label>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="submit-btn">Add Item</button>
          </form>
        </div>

        {/* Display Items */}
      </div>
    </>
  );
};

export default Add;

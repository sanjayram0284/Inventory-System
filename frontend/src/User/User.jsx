import React, { useEffect, useState } from 'react';
import './User.css';
import { FaInfoCircle } from "react-icons/fa";

const User = () => {
  const [availableItems, setAvailableItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [purchaseSearchTerm, setPurchaseSearchTerm] = useState('');

  // Fetch available items from the backend
  useEffect(() => {
    fetchAvailableItems();
  }, []);

  const fetchAvailableItems = async () => {
    try {
      const response = await fetch('http://localhost:5000/items');
      const data = await response.json();
      setAvailableItems(data);
    } catch (error) {
      console.error('Error fetching available items:', error);
    }
  };

  // Add item to cart and decrement quantity in the database
  const addToCart = async (item) => {
    if (item.quantity === 0) {
      alert("Item out of stock!");
      return;
    }

    try {
      // Decrement quantity in the database
      const response = await fetch(`http://localhost:5000/items/${item._id}/decrement`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantityToDecrement: 1 }) // Decrement by 1
      });

      if (!response.ok) {
        throw new Error('Failed to decrement quantity in the database');
      }

      const updatedItem = await response.json();

      // Update local state
      const updatedAvailableItems = availableItems.map(availItem =>
        availItem._id === item._id ? { ...availItem, quantity: availItem.quantity - 1 } : availItem
      );
      setAvailableItems(updatedAvailableItems);

      // Update cart
      const existingItem = cart.find(cartItem => cartItem._id === item._id);
      if (existingItem) {
        setCart(cart.map(cartItem =>
          cartItem._id === item._id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        ));
      } else {
        setCart([...cart, { ...item, quantity: 1 }]);
      }
    } catch (error) {
      console.error('Error decrementing quantity:', error);
      alert('Error decrementing quantity. Please try again.');
    }
  };

  // Generate bill and update sold items in the database
  const generateBill = async () => {
    if (cart.length === 0) return;

    let totalAmount = cart.reduce((total, item) => total + item.quantity * item.price, 0);

    try {
      await Promise.all(cart.map(async (item) => {
        // Add sold item to the sold items collection
        await fetch('http://localhost:5000/solditems', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            itemName: item.itemName,
            quantity: item.quantity,
            price: item.price
          })
        });
      }));

      alert(`Bill Generated! Total Amount: $${totalAmount}`);
      fetchAvailableItems(); // Refresh available stock
      setCart([]); // Clear the cart
    } catch (error) {
      console.error("Error processing sale:", error);
      alert('Error generating bill. Please try again.');
    }
  };

  return (
    <div className="user-container">
      <div className="user-content">
        <h1>INVENTORY</h1>
        <a href='/User/Userinfo'><FaInfoCircle className="icon" /></a>
      </div>

      <div className="user-sections">
        {/* Available Stock Section */}
        <div className="user-section styled-section">
          <h2>AVAILABLE STOCK</h2>
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search Available Items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <table className="user-stock-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Date of Arrival</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {availableItems
                .filter(item => item.itemName.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((item) => (
                  <tr key={item._id}>
                    <td>{item.itemName}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price}</td>
                    <td>{item.date}</td>
                    <td>
                      <button onClick={() => addToCart(item)}>Add</button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Purchase Entry Section */}
        <div className="user-section purchase-section">
          <h2>PURCHASE ENTRY</h2>
          {/* Search Bar for Purchase Entry */}
          <input
            type="text"
            placeholder="Search Purchased Items..."
            value={purchaseSearchTerm}
            onChange={(e) => setPurchaseSearchTerm(e.target.value)}
          />
          <table className="user-stock-table">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.filter(item => item.itemName.toLowerCase().includes(purchaseSearchTerm.toLowerCase()))
                .map((item) => (
                  <tr key={item._id}>
                    <td>{item.itemName}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price}</td>
                    <td>${item.quantity * item.price}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          {cart.length > 0 && (
            <button className="checkout-btn" onClick={generateBill}>Generate Bill</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default User;

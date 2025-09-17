import React, { useEffect, useState } from "react";
import { getItems, addItem } from "../services/api";

function ItemManager() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ itemName: "", quantity: 0, price: 0 });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  const handleAddItem = async () => {
    await addItem(newItem);
    fetchItems(); // Refresh items after adding
    setNewItem({ itemName: "", quantity: 0, price: 0 }); // Clear input fields
  };

  return (
    <div>
      <h1>Item List</h1>
      <ul>
        {items.map((item) => (
          <li key={item._id}>
            {item.itemName} - {item.quantity} - ${item.price}
          </li>
        ))}
      </ul>

      <h2>Add Item</h2>
      <input
        type="text"
        placeholder="Item Name"
        value={newItem.itemName}
        onChange={(e) => setNewItem({ ...newItem, itemName: e.target.value })}
      />
      <input
        type="number"
        placeholder="Quantity"
        value={newItem.quantity}
        onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        value={newItem.price}
        onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
      />
      <button onClick={handleAddItem}>Add Item</button>
    </div>
  );
}

export default ItemManager;

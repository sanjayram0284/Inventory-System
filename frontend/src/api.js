import axios from "axios";

const API_URL = "http://localhost:5000/api/items"; // Change port if needed

// Fetch all items
export const getItems = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching items:", error);
    return [];
  }
};

// Add a new item
export const addItem = async (newItem) => {
  try {
    const response = await axios.post(API_URL, newItem);
    return response.data;
  } catch (error) {
    console.error("Error adding item:", error);
  }
};

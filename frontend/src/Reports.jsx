import React, { useState, useEffect } from 'react';
import './Reports.css'; // Import the CSS file
import Navbar from './Navbar';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Reports = () => {
  const [soldItems, setSoldItems] = useState({
    daily: 0,
    weekly: 0,
    monthly: 0,
    yearly: 0,
    total: 0,
  });

  const [purchasedItems, setPurchasedItems] = useState({
    daily: 0,
    weekly: 0,
    monthly: 0,
    yearly: 0,
    total: 0,
  });

  // Function to simulate fetching data
  const fetchReportData = (type, category) => {
    return Math.floor(Math.random() * 1000);
  };

  // Use useEffect to load the data when the component mounts
  useEffect(() => {
    setSoldItems({
      daily: fetchReportData('daily', 'sold'),
      weekly: fetchReportData('weekly', 'sold'),
      monthly: fetchReportData('monthly', 'sold'),
      yearly: fetchReportData('yearly', 'sold'),
      total: fetchReportData('total', 'sold'),
    });

    setPurchasedItems({
      daily: fetchReportData('daily', 'purchased'),
      weekly: fetchReportData('weekly', 'purchased'),
      monthly: fetchReportData('monthly', 'purchased'),
      yearly: fetchReportData('yearly', 'purchased'),
      total: fetchReportData('total', 'purchased'),
    });
  }, []);

  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => setSidebar(!sidebar);

  // Prepare chart data for Sold Items
  const soldChartData = {
    labels: ['Daily', 'Weekly', 'Monthly', 'Yearly', 'Total'],
    datasets: [
      {
        label: 'Sold Items',
        data: [
          soldItems.daily,
          soldItems.weekly,
          soldItems.monthly,
          soldItems.yearly,
          soldItems.total,
        ],
        backgroundColor: 'rgba(75,192,192,0.6)',
        borderColor: 'rgba(75,192,192,1)',
        borderWidth: 1,
      },
    ],
  };

  // Prepare chart data for Purchased Items
  const purchasedChartData = {
    labels: ['Daily', 'Weekly', 'Monthly', 'Yearly', 'Total'],
    datasets: [
      {
        label: 'Purchased Items',
        data: [
          purchasedItems.daily,
          purchasedItems.weekly,
          purchasedItems.monthly,
          purchasedItems.yearly,
          purchasedItems.total,
        ],
        backgroundColor: 'rgba(153,102,255,0.6)',
        borderColor: 'rgba(153,102,255,1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="reports-container">
      <div className="header">
        <Navbar toggleSidebar={toggleSidebar} sidebar={sidebar} className="app-nav" />
        <h1>Reports</h1>
      </div>
      <div className="report-section">
        <div className="report-box">
          <h3>Sold Items</h3>
          <div className="chart-container">
            <Bar data={soldChartData} />
          </div>
        </div>

        <div className="report-box">
          <h3>Purchased Items</h3>
          <div className="chart-container">
            <Bar data={purchasedChartData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

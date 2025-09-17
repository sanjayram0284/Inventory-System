# Inventory Management System  

## Overview  
The **Inventory Management System** is a full-stack application built with the **MERN stack (MongoDB, Express.js, React.js, Node.js)**.  
It manages purchases, sales, stock availability, and reporting, along with secure authentication and role-based access control.  

---

## Pages  
- **AuthPage.jsx**: Authentication page (login/signup).  
- **Dashboard.jsx**: Overview of purchases, sales, and stocks.  
- **PurchasesPage.jsx**: Manage and view purchase entries.  
- **SalesPage.jsx**: Manage and view sales entries.  
- **StockPage.jsx**: View current available stock.  
- **ReportsPage.jsx**: Daily and monthly reports of transactions.  
- **PageNotFound.jsx**: 404 error page.  

---

## Services  
- **apiAuth.js**: API calls related to authentication.  
- **apiPurchases.js**: API calls related to purchases.  
- **apiSales.js**: API calls related to sales.  
- **apiStocks.js**: API calls related to stock availability.  
- **apiReports.js**: API calls related to reporting.  

---

## Utilities  
- **helper.js**: Helper functions.  
- **formatter.js**: Utility functions for date and number formatting.  
- **auth.js**: JWT token handling and authentication helpers.  

---

## Backend Overview  

### Routes  
- **authRoutes.js**: Routes related to authentication.  
- **purchaseRoutes.js**: Routes related to purchases.  
- **salesRoutes.js**: Routes related to sales.  
- **stockRoutes.js**: Routes related to stock.  
- **reportRoutes.js**: Routes related to reporting.  

### Controllers  
- **authController.js**: Handles login, signup, and JWT authentication.  
- **purchaseController.js**: Handles purchase operations.  
- **salesController.js**: Handles sales operations.  
- **stockController.js**: Manages available stock.  
- **reportController.js**: Generates daily and monthly reports.  
- **errorController.js**: Global error handler.  

### Middlewares  
- **authMiddleware.js**: Authentication and role-based authorization.  
- **limiter.js**: Rate limiting middleware to prevent abuse.  
- **sanitizer.js**: Prevents NoSQL injections.  
- **securityHeaders.js**: Sets security headers with Helmet.  
- **xssClean.js**: Sanitizes user input to prevent XSS attacks.  

### Backend Utilities  
- **AppError.js**: Custom error class.  
- **catchAsync.js**: Utility for handling async errors.  

---

## API Endpoints  

### Authentication Routes  
- **POST** `/api/auth/register`: Register a new user.  
- **POST** `/api/auth/login`: Log in an existing user.  

### Purchase Routes  
- **GET** `/api/purchases`: Get all purchases.  
- **POST** `/api/purchases`: Add a new purchase.  
- **GET** `/api/purchases/:id`: Get purchase by ID.  
- **PUT** `/api/purchases/:id`: Update purchase by ID.  
- **DELETE** `/api/purchases/:id`: Delete purchase by ID.  

### Sales Routes  
- **GET** `/api/sales`: Get all sales.  
- **POST** `/api/sales`: Add a new sale.  
- **GET** `/api/sales/:id`: Get sale by ID.  
- **PUT** `/api/sales/:id`: Update sale by ID.  
- **DELETE** `/api/sales/:id`: Delete sale by ID.  

### Stock Routes  
- **GET** `/api/stocks`: Get all available stock.  
- **GET** `/api/stocks/:itemName`: Get stock details by item name.  

### Report Routes  
- **GET** `/api/reports/daily`: Get daily reports.  
- **GET** `/api/reports/monthly`: Get monthly reports.  

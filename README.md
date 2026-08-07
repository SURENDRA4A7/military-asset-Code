# Military Asset Management System

A web-based **Military Asset Management System** built with React.js to manage, track, and monitor military assets efficiently. The application provides a centralized interface for managing assets, purchases, transfers, assignments, expenditures, and asset records.

## 📌 Project Overview

The Military Asset Management System is designed to simplify the management of military equipment and resources. It provides different modules for tracking asset inventory, assigning assets to personnel, transferring assets between bases, recording expenditures, and viewing asset information.

The application follows a component-based React architecture and communicates with backend REST APIs using Axios.

## 🚀 Features

* 🔐 User Login and Authentication
* 📊 Asset Management Dashboard
* ➕ Add and Register New Assets
* 🛒 View Purchase Records
* 🔄 Transfer Assets Between Bases
* 👤 Assign Assets to Personnel
* 📉 Record Asset Expenditure
* 🔫 Asset/Gun Gallery
* 📋 Assignment and Transfer History
* 📈 Asset Opening and Closing Balance Tracking
* 🔗 REST API Integration
* 📱 Responsive User Interface

## 🛠️ Technologies Used

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Bootstrap
* React Router
* Axios

### Backend Integration

* RESTful APIs
* HTTP/HTTPS
* Basic Authentication

### Development Tools

* npm
* Git
* GitHub
* Visual Studio Code

## 📂 Project Structure

```text
military-asset/
│
├── public/
│
├── src/
│   ├── assets/
│   │   ├── arm.jpg
│   │   ├── gun1.webp
│   │   └── gun2.jpg
│   │
│   ├── components/
│   │   ├── AssetForm.js
│   │   ├── Dashboard.js
│   │   ├── Login.js
│   │   └── Dashboard.css
│   │
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Purchases.js
│   │   ├── Transfer.js
│   │   ├── AssignAsset.js
│   │   ├── Expenditure.js
│   │   └── GunPage.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── package.json
└── README.md
```

## ⚙️ Main Modules

### 1. Login

Provides a login interface for users and stores authentication details for API communication.

### 2. Dashboard

Displays important asset information including:

* Asset Type
* Asset Name
* Opening Balance
* Purchased Quantity
* Transferred In
* Transferred Out
* Assigned Quantity
* Expended Quantity
* Closing Balance

### 3. Add Asset

Allows users to register new assets and submit asset information to the backend through a REST API.

### 4. Purchase Management

Displays purchase records including asset name, quantity, and purchase date.

### 5. Asset Transfer

Allows assets to be transferred between different military bases and maintains transfer history.

### 6. Asset Assignment

Allows assets to be assigned to military personnel and provides assignment history.

### 7. Expenditure Management

Records assets that have been expended along with the reason, quantity, and date.

### 8. Asset Gallery

Provides a visual gallery for displaying different types of military equipment/assets.

## 🔗 API Integration

The frontend communicates with a backend REST API using Axios.

The default backend API URL is:

```text
http://localhost:3031/api
```

Example API endpoints used by the application:

```text
GET    /api/assets
POST   /api/assets

GET    /api/assignments
POST   /api/assignments

GET    /api/expenditures
POST   /api/expenditures

GET    /api/transfers
POST   /api/transfers
```

## 🔐 Authentication

The application uses authentication credentials stored in the browser's local storage.

```text
username
password
```

These credentials are used when making authenticated API requests.

> For production environments, authentication credentials should be handled using a secure authentication mechanism such as JWT or OAuth rather than storing sensitive credentials directly in local storage.


The optimized production files will be generated inside the `build` directory.

## 📸 Application Modules

The application includes the following major screens:

* Login Page
* Home Page
* Asset Dashboard
* Add Asset Form
* Purchase Records
* Asset Transfer
* Asset Assignment
* Expenditure Records
* Military Asset Gallery

## 🎯 Project Objectives

* Centralize military asset information
* Improve asset tracking and visibility
* Simplify asset assignment and transfer operations
* Maintain asset expenditure records
* Provide an easy-to-use management dashboard
* Integrate frontend modules with RESTful backend services

## 🔮 Future Enhancements

* Role-based access control
* JWT-based authentication
* Admin and user dashboards
* Advanced search and filtering
* Asset edit and delete functionality
* Real-time inventory updates
* Detailed reports and analytics
* Export reports to PDF/Excel
* Cloud deployment
* Improved audit and activity logging

## 👨‍💻 Developer

**Surendra Mangali**

Java Full Stack / Backend Developer

### Technical Interests

* Java
* Spring Boot
* RESTful APIs
* React.js
* MySQL
* Hibernate
* Backend Development
* Full Stack Development



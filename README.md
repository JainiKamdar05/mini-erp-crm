# Mini ERP + CRM

A full-stack **Enterprise Resource Planning (ERP) and Customer Relationship Management (CRM)** system designed to manage customers, products, inventory, sales, and business operations from a centralized platform.

## 🚀 Project Overview

The Mini ERP + CRM system is designed for small and medium-sized businesses to manage their day-to-day operations efficiently.

The application provides role-based access, customer management, product and inventory management, and other business management features through a centralized web application.

The project is being developed using a modern web development stack with a RESTful backend API.

## ✨ Features

### 🔐 Authentication & Authorization

* User registration and login
* Password hashing using bcrypt
* JWT-based authentication
* Role-based authorization
* Multiple user roles:

  * Admin
  * Sales
  * Warehouse
  * Accounts

### 👥 Customer Management

* Create new customers
* View all customers
* View individual customer details
* Update customer information
* Delete customers
* Search customers
* Pagination
* Customer status management
* Customer type classification
* Follow-up date tracking
* GST and business information

### 📦 Product & Inventory Management

* Product creation and management
* Unique SKU for products
* Product categories
* Purchase and selling price management
* Stock quantity tracking
* Minimum stock level
* Product status
* Low-stock monitoring

### 💰 Sales Management

Planned features include:

* Sales order creation
* Customer-wise sales
* Product-wise sales
* Order status tracking
* Invoice generation
* Sales history

### 🏢 Supplier Management

Planned features include:

* Supplier registration
* Supplier details
* Supplier-wise purchases
* Supplier management

### 📊 Dashboard & Reports

Planned features include:

* Sales overview
* Customer statistics
* Inventory statistics
* Low-stock alerts
* Business performance reports

## 🛠️ Technology Stack

### Backend

* Node.js
* Express.js
* TypeScript
* MySQL
* JWT
* bcrypt
* REST API

### Frontend

* React.js
* HTML
* CSS
* JavaScript / TypeScript

### Development Tools

* Visual Studio Code
* Git
* GitHub
* Postman
* MySQL

## 📁 Project Structure

```text
mini-erp-crm/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   └── customerController.ts
│   │   │
│   │   ├── middleware/
│   │   │   └── authMiddleware.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   └── customerRoutes.ts
│   │   │
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   └── ...
│
├── .gitignore
└── README.md
```

## 🔑 User Roles

| Role      | Description                         |
| --------- | ----------------------------------- |
| Admin     | Full system access                  |
| Sales     | Customer and sales management       |
| Warehouse | Inventory and product management    |
| Accounts  | Financial and accounting operations |

## 🔗 API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Customers

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| POST   | `/api/customers`     | Create customer    |
| GET    | `/api/customers`     | Get customers      |
| GET    | `/api/customers/:id` | Get customer by ID |
| PUT    | `/api/customers/:id` | Update customer    |
| DELETE | `/api/customers/:id` | Delete customer    |

The customer listing API also supports:

* Search
* Pagination
* Customer filtering

Example:

```text
GET /api/customers?page=1&limit=10&search=ABC
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/mini-erp-crm.git
```

### 2. Navigate to the backend

```bash
cd mini-erp-crm/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory.

Example:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mini_erp_crm

JWT_SECRET=your_secret_key
```

**Do not commit the `.env` file to GitHub.**

### 5. Set up MySQL

Create the required database:

```sql
CREATE DATABASE mini_erp_crm;
```

Then create the required tables using the SQL scripts provided in the project.

### 6. Start the backend

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## 🧪 API Testing

The backend APIs can be tested using **Postman**.

Authentication-protected endpoints require a JWT token:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🔒 Security

The application currently uses:

* JWT authentication
* Password hashing with bcrypt
* Role-based authorization
* Environment variables for sensitive configuration
* Protected API endpoints

Sensitive files such as `.env` and `node_modules` are excluded using `.gitignore`.

## 📌 Current Development Status

### Completed

* [x] Project setup
* [x] MySQL database connection
* [x] User registration
* [x] User login
* [x] JWT authentication
* [x] Role-based authorization
* [x] Customer creation
* [x] Customer listing
* [x] Customer search
* [x] Customer pagination
* [x] Get customer by ID
* [x] Update customer
* [x] Delete customer

### In Progress / Planned

* [ ] Product management
* [ ] Inventory management
* [ ] Low-stock alerts
* [ ] Sales management
* [ ] Supplier management
* [ ] Purchase management
* [ ] Invoice generation
* [ ] Dashboard
* [ ] Reports
* [ ] Frontend integration
* [ ] Deployment

## 🔮 Future Enhancements

Possible future improvements include:

* Advanced analytics and reporting
* Automated low-stock notifications
* Invoice PDF generation
* Email notifications
* Audit logs
* Advanced role and permission management
* Responsive mobile interface
* Cloud deployment
* Backup and data recovery
* Multi-business support

## 👨‍💻 Author

**Jaini Kamdar**

Computer Science & Engineering Student

## 📄 License

This project is currently developed for educational and project purposes.

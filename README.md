# Happy Calculator Web App

A React-based calculator web application featuring both **user** and **admin login/registration** functionalities.  
Built using **React, Node.js, Express.js, and MongoDB**, this project offers a secure and smooth experience for performing mathematical calculations and managing user sessions.  
The app is designed with **custom CSS styling** for a clean, responsive, and interactive interface.

---

## Features

### User Features
- Register and log in as a user or admin  
- Perform basic arithmetic operations (addition, subtraction, multiplication, division)  
- Responsive UI for desktop and mobile screens  
- Track user sessions and manage personalized access  

### Admin Features
- View all registered users  
- Manage login credentials and sessions  
- Access secure admin dashboard  

---

## Calculation Methods

The calculator performs standard mathematical operations using JavaScript functions and React state management:

The Happy Calculator supports multiple types of operations:

| Category | Functionality | Example / Method Used |
|-----------|----------------|----------------------|
| Basic Arithmetic | Addition, Subtraction, Multiplication, Division | `a + b`, `a - b`, `a * b`, `a / b` |
| Advanced Math | Percentage, Power, Square Root | `(a / 100) * b`, `Math.pow(a, b)`, `Math.sqrt(a)` |
| Grocery Calculator | Calculates total cost and balance vs. budget | `total = Σ(price × quantity)` |
| Currency Exchange | Converts amount based on exchange rate | `converted = amount × rate` |

All operations are handled dynamically through React state and hooks (`useState`, `useEffect`) for real-time updates.


---

## Tech Stack

| Layer | Technologies Used |
|-------|-------------------|
| Frontend | React, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Tools | Axios, Postman, Vercel, MongoDB Atlas, VS Code |

---

## Installation and Setup

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone https://github.com/asinsakthivel/happy-calculator.git
cd Happy_calculator_web
cd backend
npm install
npm start
The backend will run on http://localhost:5000
3. Setup the frontend
cd frontend
cd my-app
npm install
npm start

The frontend will run on http://localhost:3000

Author
Asin Sakthivel
Full Stack Developer (MERN Stack)
Email: asinsakthivel0033@gmail.com
Portfolio: https://portfolio-lk7dzj6we-asinsakthivels-projects.vercel.app
GitHub: https://github.com/asinsakthivel
Location: Tamil Nadu, India

License
This project is open-source and available under the MIT License.




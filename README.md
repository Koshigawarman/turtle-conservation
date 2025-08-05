# Project Title:

Turtle Conservation Management System

# Description:

A full-stack MERN (MongoDB, Express, React, Node.js) web application designed to manage and support turtle conservation efforts — including data tracking, report submission, and awareness.

# Project Folder Structure:

turtle-conservation/
├── backend/ # Node.js + Express API with MongoDB
│ ├── controllers/
│ ├── models/ # Mongoose schemas
│ ├── routes/ # API endpoints
│ ├── uploads/ # File storage (e.g., images)
│ ├── .env.example
│ └── package.json
│
├── frontend/ # React application powered by Vite
│ ├── public/
│ ├── src/
│ ├── .env.example
│ └── package.json
│
├── .gitignore
└── README.md

# How to Run the Project Locally:

# Backend Setup:

Step 1: Open terminal and navigate to the backend folder:
cd backend

Step 2: Install dependencies:
npm install

Step 3: Create a .env file using the provided .env.example and fill in your values.

Step 4: Start the backend server:
npm run dev
Backend server will run at:
http://localhost:5000

# Frontend Setup:

Step 1: Open a new terminal and navigate to the frontend folder:
cd frontend

Step 2: Install frontend dependencies:
npm install

Step 3: Create a .env file based on .env.example and add the API base URL:
VITE_API_URL=http://localhost:5000/api

Step 4: Start the React development server:
npm run dev
Frontend will be available at:
http://localhost:5173

# Technologies Used:

# Frontend:

React

Vite

JavaScript

Tailwind CSS / Bootstrap

# Backend:

Node.js

Express.js

MongoDB

Mongoose

# Other Tools & Libraries:

REST API

dotenv

CORS

Nodemon

Multer

# Author:

Koshigawarman Yoganathan

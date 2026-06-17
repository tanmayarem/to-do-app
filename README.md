# To Do App

A simple, plain-vanilla To Do application built from scratch to learn JavaScript fundamentals. This project demonstrates basic frontend-backend communication without complex frameworks or database persistence.

## Project Overview

This is a **learning project** focused on understanding core JavaScript concepts rather than building production-ready code. It features:
- A minimal Express.js backend server
- A vanilla JavaScript frontend (no frameworks)
- In-memory data storage (data resets on server restart)
- RESTful API with CRUD operations

**Note:** This is intentionally kept simple and plain. The focus was on learning JavaScript syntax, DOM manipulation, and HTTP requests rather than copying code or using advanced patterns.

## Features

-  Add new to-do tasks
-  Mark tasks as completed
-  Delete tasks
-  Real-time UI updates
-  CORS-enabled for frontend-backend communication

## Tech Stack

**Backend:**
- Node.js
- Express.js

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript

**Data Storage:**
- In-memory array (server-side only)
- ⚠️ Data is cleared when the server restarts

##  Project Structure

```
To Do App/
├── todo-backend/
│   ├── index.js          # Express server & API endpoints
│   └── package.json      # Backend dependencies
└── todo-frontend/
    ├── index.html        # HTML structure
    ├── app.js            # Frontend logic & API calls
    └── style.css         # Styling
```

##  Getting Started

### Prerequisites
- Node.js installed on your machine
- A terminal/command prompt

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/to-do-app.git
   cd to-do-app
   ```

2. **Setup Backend**
   ```bash
   cd todo-backend
   npm install
   ```

3. **Start the Backend Server**
   ```bash
   node index.js
   ```
   The server will run on `http://localhost:5000`

4. **Open Frontend**
   - Navigate to the `todo-frontend` folder
   - Open `index.html` in your web browser
   - Or use a live server extension in VS Code

### How to Use

1. Type a task in the input field
2. Click "Add Todo" to add it to your list
3. Click the "Complete" button to mark a task as done
4. Click the "Delete" button to remove a task

##  API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/:id` | Mark todo as completed |
| DELETE | `/todos/:id` | Delete a todo |

##  Important Notes

- **Data Persistence:** Todos are stored in server memory only. When the server stops, all data is lost.
- **No Database:** This project intentionally avoids database setup to keep it simple and focused on core JavaScript learning.
- **Learning Project:** This code prioritizes clarity and simplicity over production best practices.

##  What I Learned

This project helped me understand:
- Basic Express.js server setup
- REST API design with CRUD operations
- CORS headers for cross-origin requests
- Vanilla JavaScript DOM manipulation
- Fetch API for HTTP requests
- How frontend and backend communicate



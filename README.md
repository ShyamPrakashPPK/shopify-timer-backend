# Shopify Countdown Timer Backend

A REST API backend for the Shopify Countdown Timer App, built with **Node.js**, **Express**, and **MongoDB**.  
Handles all timer CRUD operations for multiple stores and is organized for clarity and scalability.

---

## 🚀 Features

- CRUD API for countdown timers (multi-store via `storeId`)
- Modular folder structure (controllers, routes, models, helpers)
- Easy configuration via `.env`
- CORS-enabled, JSON body parsing
- Nodemon for easy active development

---

## 🗂 Project Structure

/backend
/controllers # Route controllers (business logic)
timerController.js
/helpers # Utility/helper functions
responseHelper.js
/models # Mongoose models
Timer.js
/routes # API routes
timerRoutes.js
.env # Environment variables
index.js # Entry point
package.json
README.md

text

---

## ⚡️ Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB (Atlas or local)

---

### 1. Clone and Install

git clone <your-backend-repo-url> backend
cd backend
npm install

text

---

### 2. Configure Environment

Create a `.env` file in the root directory:
MONGODB_URI=your-mongodb-connection-string
PORT=5000

text

Example for MongoDB Atlas:
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<database>
PORT=5000

text

---

### 3. Start the Server

For development (with auto-reloading via nodemon):
npm run dev

text
For production:
npm start

text

Service will run on [`http://localhost:5000`](http://localhost:5000) by default.

---

## 📖 API Endpoints

All timer objects are namespaced by `storeId`.

| Method | Endpoint                | Description           | Body/Params              |
|--------|-------------------------|-----------------------|--------------------------|
| POST   | `/api/timers`           | Create new timer      | Timer fields (JSON)      |
| GET    | `/api/timers?storeId=XX`| Get all timers (store)| -                        |
| PUT    | `/api/timers/:id`       | Update existing timer | Timer fields (JSON)      |
| DELETE | `/api/timers/:id`       | Delete timer          | -                        |

**Timer object fields:**
- `storeId` (String, **required**)
- `name` (String, **required**)
- `start` (ISO Date String, **required**)
- `end` (ISO Date String, **required**)
- `description` (String, optional)
- `color`, `size`, `position`, `urgencyType` (String, optional)

Example timer object for POST/PUT:
{
"storeId": "store-xyz",
"name": "Spring Flash Sale",
"start": "2024-07-01T10:00:00Z",
"end": "2024-07-02T10:00:00Z",
"description": "24-hour event",
"color": "#ff0000",
"size": "large",
"position": "top",
"urgencyType": "banner"
}


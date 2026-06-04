# 🌌 Glassmorphic Blog Engine & Modular API Explorer

Welcome to the **Glassmorphic Blog Engine & Admin Suite**—a next-generation, premium-designed full-stack application built for managing publications while offering a live, interactive exploration of the RESTful API endpoints. 

This project fulfills all criteria for the **Blog API & Pagination Assignment** with a visual interface that implements a natural, highly polished **Glassmorphism design system** in React (Frontend) and a **fully separated, modular structure** in Node.js & Express (Backend).

---

## 🎨 Visual Identity & Design System

The frontend interface is engineered around the principles of **Glassmorphism** to create a natural, premium visual experience that feels fluid and organic.

### 🔮 Key Aesthetic Elements:
*   **Translucent Backdrop Blur:** Panels utilize `backdrop-filter: blur(16px) saturate(120%)` with a light-diffusing base (`rgba(255, 255, 255, 0.03)`) to separate content layers from the background without losing depth.
*   **Vibrant Kinetic Orbs:** Floating, multi-colored background blobs move in smooth, infinite trajectories (`float` keyframe animation), generating dynamic refractions through the overlay glass layers.
*   **Fine-Glow Borders:** Sleek `1px` borders featuring gradient transparency (`rgba(255, 255, 255, 0.08)`) with purple-to-cyan focus glows when inputs are active.
*   **Tactile Interactions:** Micro-animations for button hovers (`transform: translateY(-2px)`), state selections, and modal scale animations create a responsive, natural feedback loop.

---

## 📂 Project Architecture

To maximize maintainability and adhere to industry standards, both the frontend and backend architectures have been decomposed from monoliths into clean, modular files.

### 📦 Complete Directory Tree
```text
blog/
├── backend/                   # Node.js & Express Backend Service
│   ├── data/
│   │   └── mockData.js        # In-memory data store with modification API
│   ├── middleware/
│   │   └── logger.js          # Custom server request logging middleware
│   ├── routes/
│   │   ├── auth.js            # Login route controller (demo validation)
│   │   └── posts.js           # CRUD blog post routes with validation
│   ├── package.json           # Node project configuration
│   └── server.js              # Express app bootstrap & router mounting
│
├── frontend/                  # React Frontend Application (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConsoleLogs.jsx   # Real-time dashboard API logger panel
│   │   │   ├── DeleteConfirmModal.jsx  # Destruction confirmation modal
│   │   │   ├── Header.jsx        # Glass header & user logout profile bar
│   │   │   ├── Login.jsx         # Frosted glass authentication screen
│   │   │   ├── PostCard.jsx      # Individual blog publication card
│   │   │   └── PostFormModal.jsx # Creation & Editing unified form
│   │   │   └── SearchPanel.jsx   # Search filters & display limits widget
│   │   ├── App.css            # Scaffolding styles overrides
│   │   ├── App.jsx            # State orchestrator & core fetch adapter
│   │   ├── index.css          # Color tokens, fonts, and Glassmorphism CSS
│   │   └── main.jsx           # React render entry point
│   ├── index.html             # Main document template & meta headers
│   └── package.json           # React dependencies configuration
│   └── README.md              # Frontend specific details
│
└── README.md                  # Main Root Documentation
```

---

## ⚡ Feature Matrix (Specs Checklist)

### 🛡️ Express API Features
- [x] **Separated Routing:** Modular routes split into logical segments.
- [x] **Strict Validations:** Min 5 chars for title, min 20 chars for content, author required.
- [x] **Pagination Parameters:** Express pagination handler supporting custom pages and item limits.
- [x] **Robust Error Mapping:** Graceful handlers for invalid page numbers and out-of-bounds requests.
- [x] **Logging Middleware:** Custom runtime console logger tracking method, path, response codes, and durations.

### 💻 React UI Features
- [x] **Demo Login Integration:** Lockable screen with click-to-autofill functionality (credentials: `admin` / `password123`).
- [x] **Live API Logger Panel:** A terminal-like output dashboard displaying live HTTP request states (`PENDING`, `200 SUCCESS`, `400 BAD REQUEST`, `OFFLINE`).
- [x] **Instant Search Filter:** Real-time text matching against titles, bodies, and authors.
- [x] **Dynamic Limit Controls:** Dropdown to switch limit bounds between 2, 5, or 10 posts on-the-fly.
- [x] **Offline Resilience:** Auto-detects server connection status and provides interactive retry recovery options.

---

## 🌐 API Reference Manual

All endpoints reside under the `/api` root and return JSON payloads.

### 🔑 Authentication
#### `POST /api/login`
Validates user credentials against demo database.
*   **Payload:**
    ```json
    {
      "username": "admin",
      "password": "password123"
    }
    ```
*   **Response (200 OK):**
    ```json
    {
      "success": true,
      "token": "demo-jwt-token-xyz-123456789",
      "user": {
        "username": "admin",
        "name": "Alex Developer",
        "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format"
      }
    }
    ```

---

### 📝 Blog Publications
#### `GET /api/posts`
Retrieve a list of publications with query filtering and pagination.
*   **Query Params:**
    *   `page`: Page index (positive integer, default: `1`).
    *   `limit`: Page size limit (positive integer, default: `5`).
    *   `search`: Text filter term (filters by title, content, or author).
*   **Response (200 OK):**
    ```json
    {
      "posts": [
        {
          "id": "1",
          "title": "Mastering React Server Components",
          "content": "React Server Components (RSC) represent a paradigm shift...",
          "author": "Alex Developer",
          "createdAt": "2026-05-30T10:00:00.000Z",
          "updatedAt": "2026-05-30T10:00:00.000Z"
        }
      ],
      "totalPosts": 7,
      "totalPages": 2,
      "currentPage": 1,
      "limit": 5
    }
    ```
*   **Edge Case Error (400 Bad Request - Page Out of Bounds):**
    ```json
    {
      "error": "Page 5 does not exist. Total pages is 2.",
      "totalPages": 2,
      "totalPosts": 7
    }
    ```

#### `GET /api/posts/:id`
Fetch details for a single blog post.
*   **Response (200 OK):** Returns the post object.
*   **Response (404 Not Found):** `{"error": "Post with ID 999 not found"}`

#### `POST /api/posts`
Create a new publication.
*   **Payload:**
    ```json
    {
      "title": "Clean Architecture Guide",
      "content": "Writing clean modular architectural code is vital for growth as a developer...",
      "author": "Alex Developer"
    }
    ```
*   **Response (210 Created):** Returns the created post object with generated `id`, `createdAt`, and `updatedAt`.
*   **Response (400 Bad Request - Validation Failure):**
    ```json
    {
      "error": "Validation failed",
      "details": [
        "Title must be at least 5 characters long",
        "Content must be at least 20 characters long"
      ]
    }
    ```

#### `PUT /api/posts/:id`
Modify details of an existing publication.
*   **Payload:** Same format as `POST`.
*   **Response (200 OK):** Returns the updated post object with modified fields and updated `updatedAt` timestamp.

#### `DELETE /api/posts/:id`
Permanently remove a publication.
*   **Response (200 OK):**
    ```json
    {
      "message": "Post successfully deleted",
      "post": { "id": "1", "title": "..." }
    }
    ```

---

## 🚀 Installation & Local Launch

Follow these steps to spin up the local servers and view the interface.

### 1️⃣ Clone and Setup Workspace
Make sure you have [Node.js (v18+)](https://nodejs.org/) installed.

```bash
# Navigate to the workspace
cd blog

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2️⃣ Start Backend Server
From the `backend` folder, run the Express server:
```bash
# In blog/backend
npm run dev
# Server will run on http://localhost:5000
```

### 3️⃣ Start Frontend Dev Server
From the `frontend` folder, launch the Vite development server:
```bash
# In blog/frontend
npm run dev
# Dev interface will launch on http://localhost:5173/
```

Open your browser to `http://localhost:5173/` and click the **Demo Credentials** button to log in and inspect the API!

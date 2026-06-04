# 💻 Frontend Glassmorphic Admin Console

This directory hosts the React frontend application built on top of **Vite** and styled with **Vanilla CSS** to deliver a high-performance, organic Glassmorphism dashboard.

---

## 🎨 Glassmorphic Styling System

The application relies on core CSS variables defined in [index.css](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/index.css) to build a cohesive design language:

```css
:root {
  --glass-bg: rgba(255, 255, 255, 0.03);
  --glass-border: rgba(255, 255, 255, 0.08);
  --glass-border-focus: rgba(168, 85, 247, 0.4);
  --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5);
  --color-primary: #a855f7;  /* Purple Accent */
  --color-secondary: #06b6d4;/* Cyan Accent */
}
```

### ✨ Notable Visual Features
1.  **Frosted Glass Panels:** Dynamic backdrop filters overlaying a vibrant gradient backdrop.
2.  **Interactive Elements:** Glowing active fields and smooth 3D translations on click.
3.  **Real-Time console logs:** Capture and view fetch requests (GET, POST, PUT, DELETE) live on screen.

---

## 🧩 Component Architecture

The interface is broken down into structured, isolated react components inside the [components directory](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/):

*   **[Login.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/Login.jsx):** Full screen layout for credential validation. Includes an auto-fill demo credentials card.
*   **[Header.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/Header.jsx):** Glass header bar with branding and user administrative details.
*   **[SearchPanel.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/SearchPanel.jsx):** Unified controls for search queries and page display limits.
*   **[ConsoleLogs.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/ConsoleLogs.jsx):** Dedicated terminal emulator printing real-time API logs.
*   **[PostCard.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/PostCard.jsx):** Flexible publication card template with author headers, date rendering, and administrative buttons.
*   **[PostFormModal.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/PostFormModal.jsx):** Combined modal interface for creating or updating posts. Performs validation rendering.
*   **[DeleteConfirmModal.jsx](file:///c:/Users/T490/OneDrive/Pictures/blog/frontend/src/components/DeleteConfirmModal.jsx):** Destruction warning confirmation before API submission.

---

## 🚀 Running Frontend Developer Server

From this directory:
```bash
# Install dependencies
npm install

# Start local server
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) to launch.

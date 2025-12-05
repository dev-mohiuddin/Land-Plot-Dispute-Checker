# Project: BD Land & Dispute Validator (LandCheck)

## 1. Project Overview & Architecture
This is a **MERN Stack** application with a decoupled architecture designed to verify land ownership records in Bangladesh, check for legal disputes, and generate risk reports.

### Architecture Style: **Decoupled Client-Server**
*   **Root Directory Structure:**
    *   `/client` : Next.js Frontend Application.
    *   `/server` : Node.js & Express Backend API.

## 2. Tech Stack & Dependencies

### A. Frontend (`/client`)
*   **Framework:** Next.js 14+ (App Router).
*   **State Management:** Redux Toolkit (RTK) & RTK Query (for API caching & fetching).
*   **UI Library:** shadcn/ui (Radix Primitives), Tailwind CSS.
*   **Forms:** React Hook Form + Zod validation.
*   **Icons:** Lucide React.
*   **Authentication:** JWT stored in HttpOnly Cookies (handled via Redux & Interceptors).

### B. Backend (`/server`)
*   **Runtime:** Node.js.
*   **Framework:** Express.js.
*   **Database:** MongoDB (via Mongoose ODM).
*   **Automation:** Puppeteer (for scraping government portals).
*   **Architecture Pattern:** **Controller-Service-Model (CSM)**.
    *   *Controller:* Handles HTTP Request/Response.
    *   *Service:* Contains business logic & database interaction.
    *   *Repository/Model:* Mongoose schemas & data access.
    *   *Utils/Helpers:* Contains scraping scripts & helper functions.
*   **Logging:** Winston or Morgan.

## 3. Coding Guidelines & Standards

### General Rules
*   **Comments:** Add JSDoc style comments for complex logic (especially scraping logic).
*   **Error Handling:** Use a global error handler middleware in Express.

### Frontend Rules (Next.js + Redux)
*   **State:** Use `Redux Slices` for global UI state (modals, auth) and `RTK Query` for data fetching. Do not use `useEffect` for data fetching.
*   **Components:** Create small, reusable components in `@/components`.
*   **Server/Client Components:** Use `"use client"` only when necessary (interactive UI). Keep scraping results presentation server-friendly if possible, but real-time updates need client handling.

### Backend Rules (Express + MongoDB)
*   **API Structure:** prefix all routes with `/api/v1`.
*   **Validation:** Use `Zod` middleware to validate request bodies before reaching the controller.
*   **Scraping Logic:** NEVER run Puppeteer inside the main thread. Use async workers or ensure proper browser instance management (open -> scrape -> close).
*   **Mongoose:** Use Schema Middleware (pre/post hooks) if needed, but prefer logic in Services.

## 4. Database Schema (MongoDB/Mongoose Concept)

**User Collection**
```javascript
{
  name: String,
  phone: { type: String, unique: true },
  password: { type: String, select: false }, // Hashed
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  searchHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SearchLog' }]
}
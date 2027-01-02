# Water Bottle E-Commerce Website

A full-stack e-commerce web application built with the MERN stack for browsing and purchasing water bottles, featuring dynamic filtering, infinite scrolling, local storage cart management, and a JWT-protected admin dashboard.

---

## Tech Stack

- **Frontend:** React, TanStack Query (`useInfiniteQuery`), React Intersection Observer (`useInView`)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens (JWT) with HTTP-only Cookies

---

## Key Features

- **Home Page:** Features a Hero section, a lazy-loaded New Arrivals section, Add to Cart functionality, Contact section, and category navigation.
- **Product Categories:** Browse through 3 distinct types of water bottles or view all items together via the **Shop** page.
- **Filtering & Sorting:** Every product listing page supports sorting by price (Low to High and High to Low).
- **Infinite Scrolling Pagination:** Smooth loading of products in batches of 20 as the user scrolls down.
- **Cart & Checkout System:** Supports both single-product checkout (direct fetch) and multi-product cart checkout (via `localStorage`).
- **Admin Panel:** Protected dashboard for managing products (CRUD) and tracking/completing customer orders.

---

## Core Architecture & Logic

### 1. Dynamic Product Fetching (`/readProduct`)
The application relies on a unified backend endpoint (`/readProduct`) that handles filtering based on query parameters:
- **New Arrivals:** When the user scrolls to the New Arrivals section on the home page, it triggers a request to `/readProduct?isNewArrivals=true`.
- **Category Filtering:** Clicking on any of the 3 water bottle types queries the backend for that specific category.
- **Shop All:** Navigating to the Shop page sends a query with `all=true` to retrieve all products across categories.

### 2. Infinite Scrolling & Pagination
Pagination is managed on the backend with a default limit of **20 products per page** and handled on the frontend using **TanStack Query** and `useInView`:
- **`useInfiniteQuery`:** Configured with a `getNextPageParam(lastPage, allPages)` function. It checks the condition on the last page response and returns `allPages.length + 1` to fetch the next page when available.
- **`useInView` & `useEffect`:** A sentinel `div` at the bottom of the product list is attached to a ref from `useInView`. Inside a `useEffect` hook, whenever `hasNextPage && inView` is true, `fetchNextPage()` is automatically triggered to load the next batch of products with a loading indicator.

### 3. Cart, Checkout & Order Workflow
- **Add to Cart:** Clicking "Add to Cart" stores the product information in the browser's `localStorage`.
- **URL Parameter Routing (`useParams`):** On the Checkout page (and similarly on the `/order` route), the URL parameter is split by `/` (e.g., for multiple product IDs).
  - **Single Product (`length <= 1`, flag = `true`):** The app fetches that specific product's details directly from the backend using the `/readProduct` endpoint by passing its ID.
  - **Multiple Products (`length > 1`, flag = `false`):** The app reads the product list directly from `localStorage` and maps through them to display the checkout summary.
- **Order Confirmation:** After filling in customer details and proceeding to the Order page, clicking **Confirm** finalizes the order and clears `localStorage`.

### 4. Admin Panel & Authentication
- **JWT & Cookie Authentication:** Access to `/admin` is protected using JWT stored in cookies and managed via React Context.
- **Session Refresh & Route Protection:** When visiting `/admin`, a request is sent to the refresh endpoint.
  - If the request succeeds and returns a valid token, access is granted to the Admin Panel.
  - If cookies are missing or the refresh fails, the user is redirected to the Login page.
- **Logout Flow:** Clicking **Logout** clears the session and reloads the page; since the refresh check then fails, the user is automatically navigated back to the Login page.
- **Product Management (CRUD):** Supports creating, reading, updating (using `PATCH`), and deleting products.
- **Reusable Product Component (`admin` prop):** The same product listing component used for customers is reused in the Admin Panel by passing an `admin={true}` prop.
  - When `admin={true}`, Update and Delete action icons are rendered on each product card.
  - When `admin` is not true, the standard customer UI is displayed.
- **Order Management:** Orders are paginated in the admin dashboard. Admins can click **Complete Order** (with a confirmation prompt to mark it as delivered) and use the **cross (×)** button to delete order history records.

---

## API Overview

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/readProduct` | `GET` | Fetches products using query parameters (`isNewArrivals=true`, `all=true`, category filters, sorting, `page`, `limit=20`, or specific product ID). |
| `/refresh` | `GET` | Validates cookies and issues a fresh access token for admin session persistence. |
| Admin Product Routes | `POST` / `PATCH` / `DELETE` | Create, update, and delete products (protected). |
| Admin Order Routes | `GET` / `PATCH` / `DELETE` | View paginated orders, mark orders as delivered, and delete order history (protected). |

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```

2. **Install dependencies**
   - For Backend:
     ```bash
     cd backend
     npm install
     ```
   - For Frontend:
     ```bash
     cd frontend
     npm install
     ```

3. **Environment Variables**
   Configure your `.env` file in the backend with your MongoDB connection URI, JWT secret keys, and server port.

4. **Run the application**
   - Start Backend: `npm run dev` 
   - Start Frontend: `npm run dev` 

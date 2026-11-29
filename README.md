# MUSE — Fashion & Accessories

A modern, responsive product catalogue built with React 19, featuring a minimal fashion-inspired interface, soft colors, elegant typography and iOS-inspired components.

## Academic Information

- **Student:** Nour Assoum
- **Instructor:** Dr. Salah El Falou
- **Program:** M2 Software Engineering
- **Assignment:** Assignment 1 — Product Catalogue with Routing
- **Academic Year:** 2026–2027

## Project Overview

MUSE is a product catalogue application that retrieves real product data from the Fake Store API. Users can browse collections, search for products, view detailed product information and remove products from the catalogue.

The application uses React state and props for state management and is structured to support future integration with Redux Toolkit.

## Features

- Dynamic product catalogue using the Fake Store API.
- Product details with dynamic ID-based routing.
- Live product search synchronized with URL parameters.
- Category filtering for Women, Men, Jewellery and Electronics.
- Product deletion through HTTP DELETE requests.
- Automatic catalogue updates after successful deletion.
- Custom deletion confirmation modal.
- Success notifications and error feedback.
- Loading indicators and empty result states.
- Unavailable product and 404 pages.
- Responsive desktop and mobile layouts.

## Technologies Used

- React 19
- Vite
- React Router
- JavaScript (ES6+)
- CSS3
- Lucide React
- Fake Store API
- Git and GitHub

## Installation

Clone the repository:

```bash
git clone https://github.com/assoumn/muse.git
cd muse
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| npm run dev | Start the development server |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |
| npm run lint | Check the code with ESLint |

## Application Routes

| Route | Description |
|---|---|
| / | Product catalogue |
| /?search=ring | Search results |
| /?category=jewelery | Filter by category |
| /products/:id | Product details |
| * | Page not found |

## API Integration

The application uses the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | /products | Retrieve all products |
| DELETE | /products/:id | Simulate product deletion |

Product details are retrieved from the shared catalogue state using the product ID from the URL.

**Note:** Fake Store API simulates deletion. Deleted products are removed from the application's local state after a successful request but may reappear when the application is refreshed.

## Project Architecture

```text
src/
├── assets/
├── components/
├── pages/
├── services/
├── styles/
├── App.jsx
└── main.jsx
```

Application state is centralized in App.jsx and shared with child components through props. API requests are separated into a dedicated service module to simplify maintenance and future migration to Redux Toolkit.

## Future Improvements

Assignment 2 will extend the application by introducing Redux Toolkit for centralized state management.

---

Developed as part of the M2 Software Engineering program.

© 2026 MUSE.
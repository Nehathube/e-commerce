# BStore Ecommerce

## Overview

BStore is a full-stack ecommerce prototype featuring a React frontend and an Express/MongoDB backend.

## Project Structure

```
bstore-ecommerce/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Newsletter.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── TopBar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Shop.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── package.json
└── server/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── productController.js
    ├── models/
    │   └── Product.js
    ├── routes/
    │   └── products.js
    ├── server.js
    └── package.json
```

## Getting Started

1. **Install dependencies**
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```

2. **Run development servers**
   ```bash
   # client
   npm run dev

   # server
   npm run dev
   ```

3. **Environment variables**
   Create a `.env` file in `server/` with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/bstore
   ```

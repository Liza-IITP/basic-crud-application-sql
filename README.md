# QDB CRUD (Node + MySQL)

A clean, professional CRUD app built with Express, MySQL, and EJS.

## Features
- Create, read, update, delete users
- Password check on update
- Clean folder structure (routes, db, middleware, views, public)
- Environment-based configuration

## Tech Stack
- Node.js + Express
- MySQL (mysql2)
- EJS templates

## Getting Started
1. Install dependencies:
   - `npm install`
2. Create a `.env` file from `.env.example` and update DB values.
3. Make sure your MySQL database and `users` table exist.
4. Run the app:
   - `npm run dev`

## Database Schema
```sql
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  password VARCHAR(100) NOT NULL
);
```

## Scripts
- `npm start` Run in production mode
- `npm run dev` Run with nodemon

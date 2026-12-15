# Course Management API (CSE343 - Lab 9)

Simple Udemy-style Course Management backend built with **Express.js**, **MongoDB (Mongoose)**, and **Express Router**.

## Project Structure

```
course-api/
├── server.js
├── routes/
│   └── courseRouter.js
└── models/
    └── Course.js
```

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your MongoDB connection string (`MONGO_URI`).
3. Start the server:
   ```bash
   npm start
   ```

## Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `POST` | `/api/courses` | Create a new course |
| `GET` | `/api/courses` | Get all courses (optional `?category=Web Development`) |
| `GET` | `/api/courses/:id` | Get one course by ID |
| `PUT` | `/api/courses/:id` | Update a course by ID |
| `DELETE` | `/api/courses/:id` | Delete a course by ID |

## Sample Course Body (JSON)

```json
{
  "title": "Complete Web Development Bootcamp",
  "description": "Learn HTML, CSS, JavaScript, Node.js, and MongoDB from scratch.",
  "instructorName": "Tarek Hassouna",
  "price": 49.99,
  "category": "Web Development"
}
```

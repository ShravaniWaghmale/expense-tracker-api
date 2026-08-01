# Smart Expense Tracker API

A RESTful API built with **Node.js** and **Express.js** for managing personal expenses. The API allows users to create, retrieve, filter, summarize, and delete expenses while storing data in a local JSON file.

---

## Features

- Add a new expense
- View all expenses
- Filter expenses by category
- Calculate total expenses
  - Overall total
  - Category-wise total
- Delete an expense
- Input validation and error handling
- Automated API testing with Jest & Supertest
- Swagger (OpenAPI) documentation

---

## Tech Stack

- Node.js
- Express.js
- Swagger UI (OpenAPI)
- Jest
- Supertest

---

## Project Structure

```text
expense-tracker-api/
│
├── README.md
├── AI_NOTES.md
├── .gitignore
├── package.json
├── package-lock.json
│
├── src/
│   ├── app.js
│   ├── server.js
│   ├── swagger.js
│   ├── controllers/
│   │   └── expenseController.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── utils/
│   │   └── fileHelper.js
│   └── data/
│       └── expenses.json
│
└── tests/
    └── expense.test.js
```

---

## Installation

Install dependencies:

```bash
npm install
```

---

## Run the Server

```bash
npm start
```

The server runs at:

```
http://localhost:3000
```

---

## Run Tests

```bash
npm test
```

All API tests are written using **Jest** and **Supertest**.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/expenses` | Add a new expense |
| GET | `/expenses` | Get all expenses |
| GET | `/expenses?category=Food` | Filter expenses by category |
| GET | `/expenses/total` | Calculate overall total |
| GET | `/expenses/total?category=Food` | Calculate total by category |
| DELETE | `/expenses/:id` | Delete an expense |

---

## Sample Request

### Add Expense

**POST** `/expenses`

```json
{
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-08-01"
}
```

### Sample Response

```json
{
  "id": "generated-uuid",
  "title": "Lunch",
  "amount": 250,
  "category": "Food",
  "date": "2026-08-01"
}
```

---

## Response Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Request successful |
| 201 | Expense created successfully |
| 400 | Invalid request or validation error |
| 404 | Expense or route not found |
| 500 | Internal server error |

---

## API Documentation (Bonus Feature)

Interactive Swagger documentation is available at:

```
http://localhost:3000/api-docs
```

Swagger allows you to explore and test every API endpoint directly from your browser.

---

## Notes

- Expense data is stored in a local JSON file (`src/data/expenses.json`).
- No external database is required.
- The project follows a modular architecture with separate routes, controllers, and utility functions.
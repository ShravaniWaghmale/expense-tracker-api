# Smart Expense Tracker API

A simple REST API built with Node.js and Express.js to manage personal expenses.

## Features

- Add an expense
- View all expenses
- Filter expenses by category
- Calculate total expenses
- Delete an expense
- Automated tests using Jest and Supertest

## Tech Stack

- Node.js
- Express.js
- Jest
- Supertest

## Project Structure

```
expense-tracker-api/
├── README.md
├── AI_NOTES.md
├── package.json
├── src/
│   ├── app.js
│   ├── server.js
│   ├── controllers/
│   ├── routes/
│   ├── utils/
│   └── data/
└── tests/
```

## Installation

```bash
npm install
```

## Run the Server

```bash
npm start
```

The server starts at:

```
http://localhost:3000
```

## Run Tests

```bash
npm test
```

## API Endpoints

### Add Expense

```
POST /expenses
```

### Get All Expenses

```
GET /expenses
```

### Filter by Category

```
GET /expenses?category=Food
```

### Get Total Expenses

```
GET /expenses/total
```

### Get Total by Category

```
GET /expenses/total?category=Food
```

### Delete Expense

```
DELETE /expenses/:id
```

## API Documentation

Swagger UI is available after starting the server:

```text
http://localhost:3000/api-docs
```

## Response Codes

| Code | Description |
|------|-------------|
|200|Success|
|201|Expense created|
|400|Invalid input|
|404|Expense or route not found|
|500|Internal server error|

## Bonus Feature

- Swagger / OpenAPI Documentation

Access it here:

```
http://localhost:3000/api-docs
```
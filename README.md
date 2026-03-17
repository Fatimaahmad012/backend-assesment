# Task API – Node.js + Express

A simple REST API for managing tasks. Uses Routes, Controllers, Services, and Models. Data is stored in memory.

## Prerequisites

- **Node.js** (v14 or higher recommended)

Check your version:

```bash
node --version
```

## Instructions to Run the Project

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Start the server

```bash
npm run dev
```

Or:

```bash
node app.js
```

You should see:

```
Server running on port 5000
```

### 3. Use the API

Base URL: **http://localhost:5000**

- **GET** http://localhost:5000 – Check if the server is running  
- **GET** http://localhost:5000/tasks – List tasks (supports `?status=`, `?search=`, `?page=`, `?limit=`)

## API Endpoints

| Method   | Endpoint       | Description                          |
|----------|----------------|--------------------------------------|
| GET      | /tasks         | List tasks (filter, search, paginate) |
| GET      | /tasks/:id     | Get one task by id                   |
| POST     | /tasks         | Create a task                        |
| PATCH    | /tasks/:id     | Update task (title, description, status) |
| DELETE   | /tasks/:id     | Delete a task                        |

### Query parameters (GET /tasks)

- `status` – Filter by `pending` or `completed`
- `search` – Search in title and description
- `page` – Page number (default: 1)
- `limit` – Items per page (default: 10, max: 100)

### Example: Create a task (POST /tasks)

Body (JSON):

```json
{
  "title": "Learn Node.js",
  "description": "Understand controllers and services",
  "status": "pending"
}
```

`title` is required. `description` and `status` are optional (`status` must be `"pending"` or `"completed"`).

## Project structure

```
├── app.js
├── package.json
├── routes/
│   └── taskRoutes.js
├── controllers/
│   └── taskController.js
├── services/
│   └── taskService.js
├── models/
│   └── taskModel.js
└── middleware/
    ├── logger.js
    └── errorHandler.js
```

## Testing with Postman or curl

1. Start the server (`npm run dev`).
2. Send requests to `http://localhost:5000/tasks` (e.g. GET, POST with JSON body).
3. For GET list, try: `http://localhost:5000/tasks?page=1&limit=5` or `http://localhost:5000/tasks?search=node`.

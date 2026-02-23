# Tasks API

A REST API for managing tasks built with Node.js fundamentals, using only the native HTTP module.

## Features

- Create, read, update, and delete tasks
- Search tasks by title or description
- Mark tasks as complete/incomplete
- Persist data to a JSON database file
- Import tasks from CSV files

## Tech Stack

- **Node.js**
- **Native HTTP module**
- **JSON**
- **CSV Parse**

## Installation

```bash
npm install
```

## Running server

```bash
npm run dev
```

The server will start on `http://localhost:3333`

## API Endpoints

### Get Tasks

- **GET** `/tasks` - List all tasks
- **GET** `/tasks?search=query` - Search tasks by title or description

### Create Task

- **POST** `/tasks`
  ```json
  {
    "title": "Task title",
    "description": "Task description"
  }
  ```

### Update Task

- **PUT** `/tasks/:id`
  ```json
  {
    "title": "Updated title",
    "description": "Updated description"
  }
  ```

### Toggle Task Complete

- **PATCH** `/tasks/:id/complete` - Mark task as complete or incomplete

### Delete Task

- **DELETE** `/tasks/:id` - Remove a task

## Importing Tasks from CSV

To import tasks from a CSV file:

```bash
node src/import-csv.js
```

Make sure your CSV file has `title` and `description` columns.

## Project Structure

```
src/
├── server.js              # HTTP server setup
├── routes.js              # API route definitions
├── database.js            # Database operations
├── import-csv.js          # CSV import utility
├── middlewares/
│   └── json.js            # JSON body parser middleware
└── utils/
    ├── build-route-path.js
    ├── extract-query-params.js
    └── normalize-text.js
```

## Learning Purpose

This project demonstrates Node.js fundamentals including:

- Native HTTP module without frameworks
- Route handling and URL pattern matching
- Middleware pattern implementation
- File system operations
- JSON data persistence

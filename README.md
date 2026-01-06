Notes API – Encore.ts
📌 Overview

This project implements a simple Notes API using Encore.ts with full CRUD operations.
Data is stored in memory (no database) and is intended for learning and practice purposes.

🛠 Tech Stack

Encore.ts

TypeScript

In-memory data storage

📄 Note Model

Each note has the following fields:

id: number
title: string
content: string

🚀 API Endpoints
➕ Create a note
POST /notes


Body:

{
  "title": "My note",
  "content": "Hello world"
}

📄 Get all notes
GET /notes


Response:

{
  "notes": [
    {
      "id": 1,
      "title": "My note",
      "content": "Hello world"
    }
  ]
}

🔍 Get a note by ID
GET /notes/:id

✏️ Update a note
PUT /notes/:id


Body:

{
  "title": "Updated title",
  "content": "Updated content"
}

❌ Delete a note
DELETE /notes/:id

▶️ Run Locally
encore dev


The API will be available on the local Encore development server.

🧠 Notes

This project uses in-memory storage, so data will reset when the server restarts.

API responses follow Encore.ts requirements, returning named interfaces instead of raw arrays.

📝 Description (for report)

Implemented a Notes API with full CRUD operations using Encore.ts and in-memory storage, following code-first API design principles.

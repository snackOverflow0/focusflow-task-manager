# FocusFlow - Full Stack Task Management

A clean, modern Task Management application built to practice the **MVC (Model-View-Controller)** architecture and RESTful API design.

## 🛠️ Backend Architecture (My Contribution)
I developed the server-side logic using a scalable MVC pattern to ensure clear separation of concerns.

### Key Features:
* **Engine:** Node.js with Express.js (ES Modules).
* **Database:** PostgreSQL hosted on **Neon.tech**.
* **Architecture:** Organized into Models, Controllers, and Routes for high maintainability.
* **Security:** Implemented parameterized SQL queries to prevent SQL Injection.
* **CORS Integration:** Configured to allow seamless communication with the frontend.

### API Endpoints:
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/todos` | Fetches all tasks from Postgres |
| `POST` | `/api/todos` | Adds a new task to the database |
| `PATCH` | `/api/todos/:id/toggle` | Toggles completion status via SQL `UPDATE` |
| `DELETE` | `/api/todos/:id` | Removes a task |

## 🚀 How to Run
1. Clone the repo.
2. Run `npm install`.
3. Create a `.env` file with your `DATABASE_URL`.
4. Run `npm start`.

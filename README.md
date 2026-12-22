# Daymark – Personal Task Management Application

**Make room for what matters.**

Daymark is a full-stack task management application built using the MERN stack. It helps users organise their daily activities, manage priorities, and keep track of their progress through a clean and intuitive interface.

The application includes secure user authentication, personal task management, date-based task planning, and a dedicated admin dashboard for managing users and tasks.

## Features

### User Features

- **User Authentication:** Register and log in securely using email and password.
- **Secure Sessions:** Short-lived access tokens and refresh tokens stored in HTTP-only cookies.
- **Personal Dashboard:** View an overview of tasks and track task completion.
- **Task Management:** Create, view, edit, complete, and delete personal tasks.
- **Date-Based Planning:** Assign dates to tasks and organise activities using an interactive calendar.
- **Task Filtering:** Filter tasks by their completion status.
- **Search:** Quickly find tasks using their titles and descriptions.
- **Responsive Interface:** Designed to work across desktop and mobile screen sizes.

### Admin Features

- **Admin Dashboard:** A dedicated dashboard for administrative activities.
- **User Management:** View registered users and search user information.
- **Individual User Details:** View a user's account information and associated tasks.
- **Task Management:** View and manage tasks across users.
- **User Deletion:** Delete user accounts with appropriate ownership and administrative restrictions.
- **Role-Based Access:** Separate permissions for regular users and administrators.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| State Management | Redux Toolkit |
| Routing | React Router |
| API Requests | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Validation | express-validator |
| Deployment | Vercel, Render (planned) |

## Project Architecture

The backend follows a layered architecture using the Repository Pattern to separate responsibilities and keep the code organised.

- **Models:** Define MongoDB schemas using Mongoose.
- **Repositories:** Handle database operations.
- **Services:** Contain application logic and business rules.
- **Controllers:** Process requests and send responses.
- **Routes:** Define API endpoints.
- **Middlewares:** Handle authentication, authorisation, and request validation.
- **Utilities:** Handle reusable functionality such as token generation and token hashing.

This structure makes the backend easier to maintain, test, and extend.

## Security

Security was an important consideration during development.

- Passwords are hashed using bcryptjs before being stored.
- Access and refresh tokens use separate JWT secrets.
- Access tokens have a short expiration period.
- Refresh tokens are stored as hashes in the database.
- Authentication tokens are delivered through HTTP-only cookies.
- Refresh tokens can be rotated and revoked.
- Protected routes restrict access to authenticated users.
- Role-based authorisation separates user and admin permissions.
- Express Validator is used to validate incoming requests.
- Users can access and manage only their own tasks.

## Getting Started

Follow these steps to run Daymark locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas-database)

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd daymark
```

### 2. Set up the backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the required environment variables:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
```

Use the exact MongoDB environment variable name expected by your database configuration if it differs from `MONGO_URI`.

Start the backend using the development script configured in `package.json`:

```bash
npm run dev
```

The backend will run locally on:

```text
http://localhost:5000
```

### 3. Set up the frontend

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Vite will provide the local development URL, usually:

```text
http://localhost:5173
```

## Environment Variables

Keep all environment variables private.

Never commit `.env` files, database credentials, or JWT secrets to GitHub.

The project should use environment variables for local development and production deployment.

## Future Improvements

Potential improvements for future versions include:

- Task priority levels.
- Notifications and reminders.
- Recurring tasks.
- More advanced productivity analytics.

## Author

Developed as a full-stack MERN project to practise frontend development, backend architecture, authentication, database management, and application deployment.

---

**Daymark – Make room for what matters.**
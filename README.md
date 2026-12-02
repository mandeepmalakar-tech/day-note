# Notes App

A modern MERN-style notes application with a React and Tailwind CSS interface, plus an Express and MongoDB REST API.

> **Project status:** The dashboard UI and backend authentication/notes endpoints are implemented. The frontend landing page and authentication screens are still being integrated with the application and API.

## Screenshots

### Dashboard

![Notes dashboard](./App%20UI/Note%20app%20ui.jpg)

### Landing page

![Notes landing page](./App%20UI/Landing%20Page%20of%20Notes.png)

### Dark mode landing page

![Dark mode notes landing page](./App%20UI/Dark%20Mode%20Notes%20Landing%20Page.png)

### Design palette

![Notes app color palette](./App%20UI/color%20pallete.jpg)

## Features

- Responsive notes dashboard
- Recent folder and note sections
- Search box, navigation filters, and profile header
- Sidebar with Calendar, Archive, and Trash sections
- Color-coded note cards and folder cards
- Custom fonts and Tailwind CSS styling
- User signup and login
- Password hashing with bcrypt
- JWT-based authentication
- Protected note retrieval
- MongoDB-backed users and notes

## Tech Stack

### Frontend

- React 19
- Vite 7
- React Router
- Tailwind CSS 4
- Axios
- Lucide React and React Icons
- Radix UI
- Motion

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- bcryptjs
- JSON Web Tokens
- dotenv
- Multer

## Project Structure

```text
Notes App/
|-- App UI/                    # Product and design screenshots
|-- Backend/
|   |-- server.js              # Application entry point
|   |-- src/
|   |   |-- app.js             # Express configuration and routes
|   |   |-- config/db.js       # MongoDB connection
|   |   |-- controllers/       # Auth and note request handlers
|   |   |-- middleware/        # JWT authentication middleware
|   |   |-- models/            # Mongoose user and note schemas
|   |   |-- routes/            # Auth and notes endpoints
|   |   |-- service/           # Token service
|   |   `-- utils/             # Shared note utilities
|   `-- package.json
|-- Frontend/
|   |-- src/
|   |   |-- App.jsx            # Application entry component
|   |   |-- API/               # Shared API configuration
|   |   |-- assets/            # Images and custom fonts
|   |   |-- components/        # Reusable UI components
|   |   `-- pages/             # Landing, dashboard, login, and signup pages
|   |-- vite.config.js
|   `-- package.json
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB Atlas or a local MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/mandeepmalakar-tech/day-note.git
cd day-note
```

### 2. Configure the backend

Create `Backend/.env`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/notes-app
JWT_SECRET=replace-with-a-long-random-secret
```

Use a MongoDB Atlas connection string in `MONGO_URI` if MongoDB is hosted remotely.

### 3. Install and start the backend

```bash
cd Backend
npm install
node server.js
```

The API will run at `http://localhost:3000`.

### 4. Install and start the frontend

Open a second terminal:

```bash
cd Frontend
npm install
npm run dev
```

Vite prints the frontend URL in the terminal, usually `http://localhost:5173`.

## Backend API

Base URL: `http://localhost:3000`

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | Health check |
| `POST` | `/api/auth/signup` | No | Create a user |
| `POST` | `/api/auth/login` | No | Login and receive a JWT |
| `GET` | `/api/notes` | Bearer token | Fetch all notes |
| `POST` | `/api/notes` | Bearer token | Create a note |

### Signup

```json
{
  "name": "Mandeep",
  "email": "mandeep@example.com",
  "password": "securePassword123"
}
```

### Login

```json
{
  "email": "mandeep@example.com",
  "password": "securePassword123"
}
```

### Create a note

Send the login JWT in the `Authorization` header:

```http
Authorization: Bearer <jwt-token>
```

```json
{
  "title": "Project ideas",
  "description": "Build a personal knowledge workspace"
}
```

## Frontend Development

The dashboard is the active route in `Frontend/src/App.jsx`.

```bash
cd Frontend
npm run dev     # Start the Vite development server
npm run build   # Create a production build
npm run lint    # Run ESLint
npm run preview # Preview the production build locally
```

## Current Limitations

- The frontend and backend are not yet fully connected.
- The frontend currently renders the dashboard directly.
- Authentication pages exist but are not integrated into application routing.
- Update and delete note handlers are not implemented.
- Notes are not currently associated with individual users.
- The backend package scripts do not yet include `dev` or `start`.
- CORS configuration may be required when frontend and backend origins differ.

## Roadmap

- [ ] Connect React pages with the backend API
- [ ] Add protected frontend routes
- [ ] Persist notes in the authenticated user's account
- [ ] Add note update and delete operations
- [ ] Add folder creation and management
- [ ] Implement calendar, archive, and trash views
- [ ] Improve form validation and API error handling
- [ ] Add dark mode
- [ ] Add automated frontend and backend tests
- [ ] Add Docker and deployment configuration

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Open a pull request.

## Author

Built by [tagda-coder](https://github.com/tagda-coder).

# QuickNote - MERN Stack Note-Taking Application

A full-stack note-taking application built with React, Node.js/Express.js and PostgreSQL for the 10P Shine Internship Program.

## Features

### User Management
- User registration with username validation
- JWT-based authentication
- Secure password hashing with bcrypt
- Password reset via email
- Profile management (update username and email)

### Note Management
- Create, read, update, and delete notes
- Rich text editor with TinyMCE
- Mark notes as complete/incomplete
- Set due dates for notes
- Search functionality across notes
- Soft delete support

### Technical Features
- Session-less authentication using JWT tokens
- Request logging with Pino
- Input validation with express-validator
- PostgreSQL database with Prisma ORM
- Comprehensive test coverage with Mocha and Chai

## Tech Stack

### Backend
- Node.js with Express.js
- PostgreSQL database
- Prisma ORM
- Passport.js for authentication (Local & JWT strategies)
- bcrypt for password hashing
- Nodemailer for email functionality
- Pino for logging
- Express Validator for input validation

### Frontend
- React 19 with TypeScript
- Vite for build tooling
- React Router v7 for routing
- TailwindCSS v4 for styling
- TinyMCE for rich text editing
- Socket.io client for real-time features
- Lucide React for icons
- date-fns for date formatting

## Setup Guide

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- Gmail account for email functionality (or other SMTP provider)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
JWT_SECRET="your-secret-key"
PORT=8080
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-app-password"
```

4. Generate Prisma client:
```bash
npm run generate
```

5. Run database migrations:
```bash
npm run migrate
```

6. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:8080`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (if needed):
```env
VITE_API_URL=http://localhost:8080
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`.

## API Endpoints

### User Routes
- `POST /signup` - Register a new user
- `POST /login` - Authenticate user and receive JWT token
- `POST /sendEmail` - Send password reset email
- `POST /resetPassword` - Reset password with token
- `POST /update` - Update user account information (protected)

### Note Routes
All note routes require JWT authentication via Bearer token.

- `GET /notes` - Get all user notes (supports `?search=query` parameter)
- `POST /notes` - Create a new note
- `PUT /notes/edit/:id` - Update a note by ID
- `PUT /notes/complete/:id` - Mark note as complete/incomplete
- `DELETE /notes/delete/:id` - Delete a note by ID

## Testing

Run backend tests:
```bash
cd backend
npm test              # Run all tests
npm run test:user     # Run user tests only
npm run test:note     # Run note tests only
```

## Development Scripts

### Backend
- `npm run dev` - Start development server with hot reload and formatted logs
- `npm run generate` - Generate Prisma client
- `npm run migrate` - Run database migrations
- `npm run introspect` - Pull database schema
- `npm test` - Run test suite

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
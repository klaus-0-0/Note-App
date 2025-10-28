📝 Notes Application
A full-stack notes application where users can create, manage, and organize their personal notes with secure authentication and theme customization.

🚀 Features
👤 User Features
📝 Create Notes - Add new notes with title and content
👀 View Notes - Browse all your personal notes
✏️ Edit Notes - Update existing notes (future update)
🗑️ Delete Notes - Remove notes with confirmation
🎨 Theme Support - Dark/Light mode toggle
🔐 Secure Authentication - JWT-based login/signup

🛡️ Security Features
JWT Authentication - Secure token-based authentication
Password Hashing - bcrypt with salt rounds
Protected Routes - Middleware for route protection
Input Validation - Server-side validation
CORS Protection - Configured for specific origins

🛠️ Tech Stack
Frontend
React - UI framework
Tailwind CSS - Styling and theming
Axios - HTTP client
React Router - Navigation
Context API - Theme management

Backend
Node.js - Runtime environment
Express.js - Web framework
PostgreSQL - Database
Prisma - ORM
JWT - Authentication
bcrypt - Password hashing

🔧 API Endpoints
Authentication
POST /api/signup - User registration
POST /api/login - User login

Notes
GET /api/fetchNotes - Get user's notes
POST /api/uploadNote - Create new note
DELETE /api/deleteNotes - Delete note (with confirmation)

Middleware
tokenverify - JWT authentication middleware

🚀 Installation
Prerequisites
Node.js 16+
PostgreSQL
npm

# backend
cd backend
npm install

# Database setup
npx prisma generate
npx prisma migrate dev --name init
# Start server
node index.js

# frontend
cd frontend
npm install
Edit config.js with your API URL
npm run dev

🗃️ Database Schema
model User {
  id       String @id @default(cuid())
  username String
  email    String @unique
  password String
  notes    Note[]
  createdAt DateTime @default(now())
}

model Note {
  id        String   @id @default(cuid())
  title     String
  content   String
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
}

# Authentication Flow
User signs up/login
Server validates credentials
JWT token generated and returned
Token stored in localStorage
Token verified for protected routes

📱 UI/UX Features
Responsive Design - Works on all devices
Dark/Light Theme - Toggle between themes
Hover Effects - Smooth transitions
Confirmation Dialogs - Safe delete operations
Loading States - Better user feedback
Clean Navigation - Intuitive user interface

🎯 Future Updates
Planned Features
✏️ Edit Notes - Update existing notes functionality
🔍 Search & Filter - Search through notes

# CarePulse AI Backend Integration

This project is a fully working full-stack MVP of the CarePulse AI healthcare portal. It is built using the required STRICT TECH STACK.

## Tech Stack
- Frontend: HTML/CSS/JS + React (existing UI kept unchanged)
- Backend API: Node.js + Express
- Database: SQLite + Prisma ORM
- Authentication: JWT + bcrypt + role-based access control
- Real-time Features: Socket.io
- File Uploads: Multer

## Prerequisites
- Node.js installed

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Initialize Database & Prisma**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

3. **Seed the database**
   ```bash
   node seed.js
   ```

4. **Start the Server**
   ```bash
   node server.js
   ```

5. **Open in Browser**
   Access `http://localhost:5000/start.html` (or whatever base page you are using).

## Available Accounts (From Seed Data)
- **Admin**: `admin@carepulse.com` / `password123`
- **Doctor**: `sarah@carepulse.com` / `password123`
- **Patient**: `emma@carepulse.com` / `password123`

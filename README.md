# AI Ticket Assistant

Welcome to **AI Ticket Assistant** — an intelligent, AI-powered ticket management system that automates the categorization, prioritization, and assignment of support tickets to the most suitable moderators.


## 🧠 Overview

This application leverages AI to streamline ticket handling by:

- Automatically categorizing support requests
- Prioritizing tickets based on urgency and content
- Matching tickets to moderators with the right skills
- Generating AI-driven insights for better resolution


## 🚀 Features

### 🎯 AI-Driven Ticket Processing

- Smart ticket categorization
- Dynamic priority assignment
- AI-generated notes for context and resolution
- Identification of relevant skills and ticket type

### 👥 Role-Based Access

- Authentication via JWT
- Access control for Users, Moderators, and Admins
- Skill management for moderators

### 🧩 Smart Ticket Assignment

- Matches moderators based on required skills
- Fallback to admin when no match is found
- Regex-based skill matching system

### ⚙️ Background Task Automation

- Event-driven architecture with Inngest
- Asynchronous processing and notifications
- Automated email alerts to assigned moderators


## 🛠️ Tech Stack

- **Frontend**: React (Vite), DaisyUI, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT
- **Background Jobs**: Inngest
- **AI Integration**: Google Gemini API
- **Email Service**: Nodemailer (Mailtrap)


## 📋 Prerequisites

Ensure the following are installed and configured:

- Node.js
- MongoDB instance
- Google Gemini API key
- Mailtrap account for email testing


## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/dsaikiran01/AI-Ticket-Assistant.git
cd AI-Ticket-Assistant
````

### 2. Install Dependencies

```bash
cd 'AI Assistant Frontend'
npm install

cd '../AI Assistant Backend'/
npm install
```

### 3. Configure Environment Variables

1. Create a `.env` file in `AI Ticket Assistant` directory and add:

```env
# MongoDB
MONGO_URI=your_mongodb_uri

# JWT
JWT_SECRET=your_jwt_secret

# Email (Mailtrap)
MAILTRAP_SMTP_HOST=your_mailtrap_host
MAILTRAP_SMTP_PORT=your_mailtrap_port
MAILTRAP_SMTP_USER=your_mailtrap_user
MAILTRAP_SMTP_PASS=your_mailtrap_password

# AI (Gemini)
GEMINI_API_KEY=your_gemini_api_key

# App URL
APP_URL=http://localhost:3000
```

2. Create a `.env` file in `AI Assistant Frontend` directory and add:

```env
VITE_SERVER_URL=http://localhost:3000/api
```

---

## 🚀 Running the Application

### 1. Start the Server

```bash
npm run dev
```

### 2. Start Inngest Dev Server

```bash
npm run inngest-dev
```

---

## 🔌 API Endpoints

### 🔐 Authentication

* `POST /api/auth/signup` — Register a new user
* `POST /api/auth/login` — Log in and receive JWT

### 📝 Tickets

* `POST /api/tickets` — Submit a new ticket
* `GET /api/tickets` — Fetch all user tickets
* `GET /api/tickets/:id` — Fetch a single ticket

### 🛠️ Admin

* `GET /api/auth/users` — Retrieve all users (Admin only)
* `POST /api/auth/update-user` — Update user role or skills (Admin only)

---

## 🔄 Ticket Lifecycle

1. **Ticket Submission**
   User submits a support ticket with a title and description.

2. **AI Analysis (via Inngest)**
   The system triggers a background event that uses AI to:

   * Classify the ticket
   * Assign a priority
   * Suggest skills
   * Generate moderator notes

3. **Moderator Matching**
   The system searches for moderators with matching skills:

   * Uses regex-based skill matching
   * Falls back to an admin if no suitable moderator is found

4. **Notification**
   An email is sent to the assigned moderator with ticket details and AI notes.

---

## 🧪 Testing

### Start Inngest Dev Server

```bash
npm run inngest-dev
```

> Runs at: [http://localhost:8288](http://localhost:8288)

### Simulate Ticket Creation

```bash
curl -X POST http://localhost:3000/api/tickets \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_JWT_TOKEN" \
-d '{
  "title": "Database Connection Issue",
  "description": "Experiencing intermittent database connection timeouts"
}'
```

---

## 📦 Dependencies Used

* `@inngest/agent-kit`
* `bcrypt`
* `cors`
* `dotenv`
* `express`
* `inngest`
* `jsonwebtoken`
* `mongoose`
* `nodemailer`

---

## 📌 Notes

* This project is intended for development and experimentation.
* Production use should include additional security, rate-limiting, error handling, and validation layers.

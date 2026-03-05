# Task Reminder App

A full-stack **MERN** (MongoDB, Express, React, Node.js) task reminder application, wrapped as a native **Android app** using **Capacitor**. Demonstrates push/local notification functionality on Android.

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────┐
│            Android App (Capacitor)          │
│  ┌───────────────────────────────────────┐  │
│  │       React Frontend (Vite)           │  │
│  │  • Task CRUD UI                       │  │
│  │  • Reminder scheduling                │  │
│  │  • Local notifications                │  │
│  └───────────────┬───────────────────────┘  │
│                  │ REST API                  │
│  ┌───────────────┴───────────────────────┐  │
│  │     Express.js Backend (Node.js)      │  │
│  │  • /api/tasks CRUD endpoints          │  │
│  └───────────────┬───────────────────────┘  │
│                  │                           │
│  ┌───────────────┴───────────────────────┐  │
│  │           MongoDB Database            │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

## 📋 Prerequisites

- **Node.js** v18+ and npm
- **MongoDB** (local or Atlas)
- **Android Studio** (for building/running the Android app)
- **Java JDK 17+** (required by Android Gradle)

## 🚀 Quick Start

### 1. Backend

```bash
cd server
npm install
npm start
```

The API server runs on <http://localhost:5000>.

### 2. Frontend (Web Dev Mode)

```bash
cd client
npm install
npm run dev
```

Opens at <http://localhost:5173> with hot reload.

### 3. Android App

```bash
cd client

# Build the React app
npm run build

# Sync web assets → Android project
npx cap sync android

# Open in Android Studio
npx cap open android
```

Then in Android Studio:

1. Wait for Gradle sync to complete
2. Select a device/emulator
3. Click **Run** ▶

## 🔔 Notifications

The app uses **Capacitor Local Notifications** to demonstrate Android notification functionality:

| Trigger | Notification |
|---------|-------------|
| Task created | "✅ Task Created" confirmation |
| Task completed | "🎉 Task Completed!" celebration |
| Reminder time reached | "⏰ Task Reminder" at the scheduled time |
| Test Alert button | "🔔 Task Reminder" demo notification |

Notifications appear in the Android notification shade with custom icons and colors.

## 📁 Project Structure

```
├── server/              # Express + MongoDB backend
│   ├── server.js        # API entry point
│   ├── models/Task.js   # Mongoose schema
│   └── routes/tasks.js  # CRUD endpoints
│
├── client/              # React + Vite + Capacitor
│   ├── src/
│   │   ├── App.jsx      # Main app component
│   │   ├── App.css      # Dark theme styles
│   │   ├── components/  # Header, TaskForm, TaskList
│   │   └── services/    # API client, notification helpers
│   ├── capacitor.config.ts
│   └── android/         # Native Android project
│
└── README.md
```

## 🛠 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Health check |

## 📱 Building the APK

```bash
cd client
npm run build
npx cap sync android
```

Then in Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**

The APK will be generated at:

```
client/android/app/build/outputs/apk/debug/app-debug.apk
```

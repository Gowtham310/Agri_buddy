# 🌿 Agri Buddy – Crop Disease Detection

An AI-powered MERN stack web app that detects crop diseases from uploaded images and provides treatment suggestions.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (running locally on port 27017)

### 1. Start the Backend
```bash
cd server
npm install
npm start
```
Server runs at **http://localhost:5000**

### 2. Start the Frontend
```bash
cd client
npm install
npm run dev
```
App runs at **http://localhost:5173**

---

## 🌱 Features
- 📸 **Image Upload** – Drag & drop or click to upload crop photos
- 🤖 **AI Disease Detection** – Powered by Plant.id API (demo mode if no key)
- 💊 **Treatment Suggestions** – Organic 🌿 and Chemical 🧪 remedies
- 📋 **Scan History** – All scans saved to MongoDB
- 🎨 **Premium Dark UI** – Glassmorphism, animations, fully responsive

## 🔑 Adding a Real API Key (Optional)
1. Get a free key at [plant.id](https://plant.id/)
2. Open `server/.env`
3. Set `PLANT_API_KEY=your_key_here`

Without a key, the app runs in **Demo Mode** with realistic mock detections.

## 📁 Project Structure
```
agri_buddy/
├── server/          # Express.js backend
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   ├── utils/       # Treatment DB & Plant API wrapper
│   └── server.js    # Entry point
└── client/          # React frontend (Vite)
    └── src/
        ├── components/  # Navbar, ResultCard, TreatmentCard, Loader
        ├── pages/       # Home, Upload (Scan), History
        └── services/    # Axios API calls
```

## 🔌 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/scan` | Upload image + detect disease |
| GET | `/api/scans` | Get scan history |
| DELETE | `/api/scans/:id` | Delete a scan |

#  AI SOC Copilot

An AI-powered Security Operations Center (SOC) assistant that helps security analysts upload, analyze, and investigate cybersecurity logs using Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG).

---

##  Features

-  JWT Authentication
-  Google OAuth Login
-  Secure file upload
-  Supports PDF, TXT, LOG, CSV, and JSON files
-  AI-powered security analysis using Google Gemini
-  Retrieval-Augmented Generation (RAG)
-  MongoDB Atlas Vector Search
-  Chat with uploaded security reports
-  Dashboard with report history
-  Rate limiting for AI endpoints
-  Password validation
-  Automatic uploaded file cleanup

---

##  System Architecture

```text
User
│
▼
React Frontend
│
▼
JWT Authentication
│
▼
Express Backend
│
▼
Upload & Validation
│
▼
File Parser
│
▼
Text Normalization
│
▼
Generate Embeddings
│
▼
MongoDB Atlas Vector Search
│
▼
Relevant Context Retrieval (RAG)
│
▼
Google Gemini AI
│
▼
Security Analysis
│
▼
Store Report
│
▼
Dashboard & Chat
```

---

##  Tech Stack

### Frontend

- React
- Bootstrap
- React Router
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Passport Google OAuth
- Multer
- Express Rate Limit

### AI

- Google Gemini API
- Retrieval-Augmented Generation (RAG)
- MongoDB Atlas Vector Search

---

##  Project Structure

```text
AI_SOC_COPILOT/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

##  Installation

### 1. Clone Repository

```bash
git clone https://github.com/Shivashankarrajeurs/AI_SOC_COPILOT
cd AI_SOC_COPILOT
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory.

Example:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_secret
GEMINI_API_KEY=your_api_key
FRONTEND_URL=http://localhost:5173
```

Run backend:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory.


Run frontend:

```bash
npm run dev
```

---

##  Supported File Types

- PDF
- TXT
- CSV
- JSON
- LOG

---

##  Authentication

- JWT Authentication
- Protected API Routes

---

##  AI Workflow

1. User uploads a report.
2. File is parsed and normalized.
3. Embeddings are generated.
4. Data is indexed into MongoDB Atlas Vector Search.
5. Relevant context is retrieved.
6. Google Gemini analyzes the report.
7. AI generates:
   - Summary
   - Severity
   - Attack Type
   - Security Recommendations
8. Report is saved for future investigation.

---

##  Future Improvements

- Explainable AI Output
- MITRE ATT&CK Mapping
- Incident Timeline
- PDF Report Export
- Advanced Dashboard Analytics
- Email Alerts
- Background Job Processing
- Multi-file Correlation

---

## 👨 Author

Shivashankar Raje Urs

GitHub: https://github.com/Shivashankarrajeurs/

LinkedIn: https://www.linkedin.com/in/shivashankar-raje-urs/

---

## ⭐ If you found this project useful

Give it a ⭐ on GitHub.

---

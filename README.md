# AI-Powered RFP Management System

## Overview
This project is an AI-powered end-to-end procurement workflow automation system that streamlines Request for Proposal (RFP) creation, vendor selection, email sending, vendor response parsing, and proposal comparison using AI. It transforms unstructured procurement workflows into structured digital processes using modern machine learning techniques.

---

## Features
- Create RFPs from natural language using AI.
- Store and manage vendors in MongoDB.
- Send RFPs via Gmail SMTP.
- Read Gmail inbox using secure Gmail OAuth integration.
- Automatically parse vendor emails using AI (Mistral + Ollama).
- Store proposals automatically.
- Compare vendor responses.
- Auto-simulate vendor replies for testing.
- End-to-end pipeline fully automated.

---

## Tech Stack

### Frontend
- React
- Axios

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Gmail API with OAuth2
- Nodemailer

### AI
- Ollama
- Mistral model

---

## Folder Structure

```
backend/
├── server.js
├── gmail-auth.js
├── credentials.json          ← Google OAuth client secrets
├── token.json                ← Gmail OAuth access token generated after auth
│
├── routes/
│   ├── rfps.js
│   ├── vendors.js
│   ├── proposals.js
│   └── email.js
│
├── models/
│   ├── Rfp.js
│   ├── Vendor.js
│   └── Proposal.js
│
├── utils/
│   ├── ai.js
│   ├── email.js
│   ├── vendorBot.js
│   └── gmailOauthListener.js
│
└── .env.example

frontend/
└── src/
    ├── pages/
    │   ├── RfpDetails.jsx
    │   ├── VendorTable.jsx
    │   └── ProposalComparison.jsx
    ├── api/
    │   ├── rfpApi.js
    │   └── proposalApi.js
    ├── App.js
    └── main.jsx
```

---

## Setup Instructions

### Clone Repository
```bash
git clone https://github.com/yourusername/rfp-management-system
cd rfp-management-system
```

---

### Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=not_required_if_using_oauth
```

---

### Start Ollama AI
```bash
ollama serve
ollama pull mistral
```

---

### Gmail OAuth Setup

1. Go to Google Cloud Console.
2. Create a new project.
3. Enable Gmail API.
4. Create OAuth Client (Desktop App).
5. Download credentials.json.
6. Place inside backend folder.

Generate token:

```bash
node gmail-auth.js
```

This will create:

```
backend/token.json
```

---

### Start Backend Server
```bash
npm start
```

Expected logs:

```
📥 Gmail API listening...
Server running on port 5000
```

---

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

Open in browser:

```
http://localhost:3000
```

---

## API Endpoints

Create RFP:
```http
POST /api/rfps/from-text
```

Get RFPs:
```http
GET /api/rfps
```

Add Vendor:
```http
POST /api/vendors
```

Send RFP:
```http
POST /api/rfps/:id/send
```

Fetch Proposals:
```http
GET /api/proposals?rfp_id=...
```

Simulate inbound email:
```http
POST /api/email/inbound
```

---

## AI Role

Mistral via Ollama is used to:
- Convert free text to RFP schema
- Parse vendor replies
- Extract pricing data
- Normalize text responses

---

## Known Limitations

- Single user only
- No attachments supported
- No authentication
- No price ranking
- No vendor scoring
- No email threading

---

## Future Scope

- Proposal AI ranking
- PDF parsing
- Document uploads
- Vendor analytics
- Multi-user auth system
- Cloud deployment

---

## Demo Flow

1. Create RFP from UI
2. Select vendors
3. Send RFP email
4. Auto vendor replies
5. Gmail parsed automatically
6. Proposals stored
7. Compare results

---

## Tools Used

ChatGPT  
Ollama  
MongoDB Compass  
Postman  
Gmail API  

---



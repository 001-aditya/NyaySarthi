NyaySarthi

## AI for Civic and Legal Empowerment

> **Understand your rights. Find the right authority. Take the next step.**

NyaySarthi is an AI-powered civic and legal empowerment platform designed to help ordinary citizens understand their rights, navigate government procedures, discover potentially relevant government schemes, generate RTI applications, identify the appropriate authority, and understand complicated bureaucratic language.

The platform is designed around one simple idea:

> **Citizens should not need to understand bureaucracy before they can access their rights.**

NyaySarthi converts a citizen's problem expressed in simple Hindi or English into a clear, understandable and actionable path.

---

# Table of Contents

- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Why NyaySarthi](#why-nyaysarthi)
- [Core Features](#core-features)
- [Complete Citizen Workflow](#complete-citizen-workflow)
- [What Makes NyaySarthi Different](#what-makes-nyaysarthi-different)
- [AI Architecture](#ai-architecture)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Backend API](#backend-api)
- [AI Services](#ai-services)
- [Database](#database)
- [Security](#security)
- [Languages](#languages)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Testing APIs](#testing-apis)
- [Production Deployment](#production-deployment)
- [Important Deployment Notes](#important-deployment-notes)
- [Limitations](#limitations)
- [Future Scope](#future-scope)
- [Trust and Safety](#trust-and-safety)
- [Hackathon Context](#hackathon-context)
- [Team](#team)
- [Disclaimer](#disclaimer)

---

# Problem Statement

## AI for Civic and Legal Empowerment

Citizens often have legitimate rights and entitlements such as:

- Consumer protections
- Tenant rights
- RTI access
- Government welfare schemes
- Public services
- Civic complaint mechanisms
- Administrative rights

However, citizens frequently struggle to use these rights because:

- Information is scattered across government portals and PDFs.
- Government and legal language is difficult to understand.
- Citizens may not know which authority handles their problem.
- RTI procedures can be confusing.
- Government scheme eligibility criteria can be complicated.
- Official forms and notices are not designed around the citizen's actual problem.
- Citizens often know that something is wrong but do not know what action to take next.

This creates a gap:

```text
Citizen has a problem
        ↓
Doesn't understand the system
        ↓
Doesn't know the authority
        ↓
Doesn't know the procedure
        ↓
Doesn't know what documents are required
        ↓
Problem remains unresolved
Our Solution

NyaySarthi acts as a citizen-facing AI assistant that transforms complicated civic and bureaucratic processes into simple actionable workflows.

Instead of only answering:

"What is my right?"

NyaySarthi focuses on:

"What is my problem, who can help me, what do I need, and what should I do next?"

The platform follows:

Citizen Problem
       ↓
AI Understanding
       ↓
Identify Issue
       ↓
Identify Right / Authority / Scheme
       ↓
Explain in Simple Language
       ↓
Generate Required Document
       ↓
Create Action Plan
       ↓
Save / Track Case
       ↓
Citizen Takes Action
Why NyaySarthi?

Traditional government information systems often expect citizens to already know:

Which department they need
Which form they need
Which terminology to search
Which authority has jurisdiction
Which documents are required
Which procedure should be followed

NyaySarthi reverses this approach.

The citizen can start with a natural sentence:

"Mere electricity bill bahut zyada aa gaya hai."

or:

"मेरे मोहल्ले में कई दिनों से कचरा नहीं उठाया जा रहा है।"

The system then helps convert that problem into an actionable path.

Core Features
1. AI Civic Chat

The AI Civic Chat is the main conversational interface.

A citizen can explain their problem naturally in Hindi or English.

Example
Citizen:

Mere electricity bill bahut zyada aa gaya hai.
Mujhe samajh nahi aa raha ki kya karu.

NyaySarthi analyzes the problem and can identify:

Intent
Category
Summary
Urgency
Relevant authority
Reason the authority is relevant
Questions that need clarification
Recommended action plan
Required documents
Potential sources
Next step
Example flow
Citizen Problem
      ↓
AI Intent Detection
      ↓
Problem Classification
      ↓
Authority Identification
      ↓
Required Information
      ↓
Action Plan

The purpose is to provide actionable guidance rather than a generic AI response.

2. RTI Generator

The RTI Generator converts a citizen's information request into a structured RTI application draft.

The citizen does not need to know the formal RTI format.

Citizen provides
Information they want
Department, if known
State
City
Ward
Optional applicant information
NyaySarthi generates
Public authority
PIO designation
Address information where available
Subject
Structured information requests
Legal basis
Fee information where available
Timeline information where available
Complete application draft
Verification notes
RTI workflow
Citizen's Question
        ↓
Information Extraction
        ↓
Department Identification
        ↓
RTI Question Structuring
        ↓
Application Generation
        ↓
Citizen Review
        ↓
Edit
        ↓
Copy / Download

The generated RTI is a draft and important details should be verified before submission.

3. Authority Finder

One of the biggest problems for citizens is:

"Where should I complain?"

A citizen usually knows their problem but not the responsible department.

Authority Finder solves this by allowing the citizen to describe the issue in natural language.

Example
"My electricity bill is unusually high."

The system can identify:

Problem
   ↓
Electricity Billing
   ↓
Relevant DISCOM / Electricity Authority
   ↓
Complaint Process
   ↓
Next Action

The response can include:

Authority name
Department
Why it is relevant
What the authority handles
Recommended action
Required documents/evidence
Verification notes
4. Government Scheme Matcher

Government schemes can be difficult to discover because eligibility depends on multiple factors.

NyaySarthi allows citizens to provide basic information such as:

State
Income
Occupation
Family size
Category

The system uses this information to identify potentially relevant schemes.

Example workflow
Citizen Profile
      ↓
State
Income
Occupation
Family Size
Category
      ↓
AI Matching
      ↓
Potential Schemes
      ↓
Eligibility Factors
      ↓
Possible Benefits
      ↓
Required Documents
      ↓
Next Steps

The system presents potential matches rather than claiming guaranteed eligibility.

Citizens should verify current eligibility through official government sources.

5. Bureaucracy Translator

Government notices and official documents often contain complicated language.

For example:

The applicant shall furnish documentary evidence
establishing domicile within 30 days of this notice.

A normal translation system may only translate the sentence.

NyaySarthi focuses on understanding and action.

It can explain:

Simple Meaning:
You need to provide proof that you live in the required location.

What You Need:
Domicile/residence-related documents.

Deadline:
30 days.

What To Do:
Submit the required proof to the mentioned authority.

Important:
Verify the exact document requirements from the official notice.
Workflow
Official / Bureaucratic Text
            ↓
AI Analysis
            ↓
Simple Meaning
            ↓
Requirements
            ↓
Deadline
            ↓
Authority
            ↓
Next Action

This is not merely language translation.

It is bureaucracy-to-action translation.

6. My Cases

NyaySarthi can store civic cases so that citizens can keep track of important issues.

A case can contain:

Title
Description
Category
Language
Status
Action plan
Relevant authority
Documents/evidence
Created date
Updated date

This allows the platform to move from:

One-time AI Answer

toward:

Citizen Case
      ↓
Guidance
      ↓
Action
      ↓
Tracking
Complete Citizen Workflow

NyaySarthi is designed as an ecosystem rather than a collection of unrelated tools.

A complete user journey can look like:

                  CITIZEN
                     |
                     v
             Describe Problem
                     |
                     v
              AI Civic Chat
                     |
          +----------+----------+
          |          |           |
          v          v           v
       Authority    RTI       Scheme
        Finder     Generator   Matcher
          |          |           |
          +----------+-----------+
                     |
                     v
             Bureaucracy
              Translator
                     |
                     v
               Action Plan
                     |
                     v
                My Cases
                     |
                     v
              Citizen Action
What Makes NyaySarthi Different?

NyaySarthi is not intended to be another generic legal chatbot.

Traditional chatbot
Question
   ↓
AI Answer
NyaySarthi
Citizen Problem
       ↓
Understand the Problem
       ↓
Identify Relevant Authority
       ↓
Identify Relevant Right / Scheme
       ↓
Explain Complicated Information
       ↓
Generate Required Document
       ↓
Create Action Plan
       ↓
Save Case
       ↓
Citizen Takes Action

The platform focuses on the complete journey from:

Problem → Understanding → Authority → Document/Scheme → Action

The key principle is:

We don't just tell citizens what they should know. We help them understand what they can do next.

AI Architecture

NyaySarthi uses a centralized AI orchestration layer.

                    User Input
                        |
                        v
                AI Orchestration
                        |
            +-----------+-----------+
            |           |           |
            v           v           v
        Intent       Context      Language
       Detection    Analysis      Detection
            |           |           |
            +-----------+-----------+
                        |
                        v
                  Civic Reasoning
                        |
            +-----------+-----------+
            |           |           |
            v           v           v
          Chat         RTI       Authority
                                  Finder
            |           |           |
            +-----------+-----------+
                        |
                        v
                Structured Response
                        |
                        v
                   Frontend UI

The backend uses dedicated services and prompts for different civic workflows.

System Architecture
                         CITIZEN
                            |
                            v
                 +----------------------+
                 |      FRONTEND        |
                 | React + Vite         |
                 | Tailwind CSS         |
                 +----------+-----------+
                            |
                            | REST API
                            v
                 +----------------------+
                 |       BACKEND        |
                 | Node.js + Express    |
                 +----------+-----------+
                            |
            +---------------+---------------+
            |               |               |
            v               v               v
      AI Services       MongoDB          Middleware
            |               |               |
            |               |               |
            v               v               v
      OpenRouter        Case Data      CORS / Helmet
                                       Rate Limiting
                                       Error Handling
            |
            +-------------------------------+
            |          |         |           |
            v          v         v           v
          Chat        RTI     Authority    Schemes
                                  |
                                  v
                             Documents
                              Analyzer
Technology Stack
Frontend
React
Vite
JavaScript
Tailwind CSS
Responsive design
React Router
Context-based language support
Backend
Node.js
Express.js
REST API architecture
JavaScript
AI
OpenRouter API
Large Language Models
Structured AI responses
Dedicated prompts for civic workflows
Database
MongoDB Atlas
Mongoose
Security
Helmet
CORS
Express Rate Limit
Environment variables
Centralized error handling
Development
Git
GitHub
npm
VS Code
Project Structure
NyaySarthi/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ...
│   │   │
│   │   ├── pages/
│   │   │   ├── ...
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── locales/
│   │   │   ├── en.js
│   │   │   └── hi.js
│   │   │
│   │   └── ...
│   │
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── chat.controller.js
│   │   │   ├── case.controller.js
│   │   │   ├── rti.controller.js
│   │   │   ├── scheme.controller.js
│   │   │   ├── authority.controller.js
│   │   │   └── document.controller.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── error.middleware.js
│   │   │   └── rateLimit.middleware.js
│   │   │
│   │   ├── models/
│   │   │   └── Case.js
│   │   │
│   │   ├── prompts/
│   │   │   ├── system.prompt.js
│   │   │   ├── rti.prompt.js
│   │   │   ├── authority.prompt.js
│   │   │   ├── scheme.prompt.js
│   │   │   └── document.prompt.js
│   │   │
│   │   ├── routes/
│   │   │   ├── chat.routes.js
│   │   │   ├── case.routes.js
│   │   │   ├── rti.routes.js
│   │   │   ├── scheme.routes.js
│   │   │   ├── authority.routes.js
│   │   │   └── document.routes.js
│   │   │
│   │   ├── services/
│   │   │   ├── ai.service.js
│   │   │   ├── case.service.js
│   │   │   ├── rti.service.js
│   │   │   ├── scheme.service.js
│   │   │   ├── authority.service.js
│   │   │   └── document.service.js
│   │   │
│   │   ├── utils/
│   │   │   ├── response.js
│   │   │   └── logger.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── README.md
└── .gitignore
Backend API
Health Check
GET /api/health

Used to verify that the backend is running.

Civic Chat
POST /api/chat

Example request:

{
  "message": "Mere electricity bill bahut zyada aa gaya hai",
  "language": "hi",
  "conversationHistory": []
}
Cases
Create Case
POST /api/cases
Get Cases
GET /api/cases
Get Individual Case
GET /api/cases/:id
Update Case
PATCH /api/cases/:id
RTI Generator
POST /api/rti/generate

Example:

{
  "language": "hi",
  "department": "Municipal Corporation",
  "location": "Lucknow, UP",
  "purpose": "Road construction spending in ward 12",
  "questions": [
    "Total amount spent",
    "Contractor names"
  ]
}
Authority Finder
POST /api/authority/find

Example:

{
  "message": "Mera electricity bill bahut zyada aa gaya",
  "location": "Delhi",
  "language": "hi"
}
Government Scheme Matcher
POST /api/schemes/match

Example:

{
  "state": "UP",
  "income": "180000",
  "occupation": "farmer",
  "familySize": "4",
  "category": "OBC",
  "language": "hi"
}
Bureaucracy / Document Analyzer
POST /api/documents/analyze

Example:

{
  "text": "The applicant shall furnish documentary evidence establishing domicile within 30 days of this notice.",
  "language": "en"
}
API Summary
Method	Endpoint	Purpose
GET	/api/health	Backend health
POST	/api/chat	AI civic conversation
POST	/api/cases	Create case
GET	/api/cases	Get cases
GET	/api/cases/:id	Get case
PATCH	/api/cases/:id	Update case
POST	/api/rti/generate	Generate RTI
POST	/api/authority/find	Find authority
POST	/api/schemes/match	Match schemes
POST	/api/documents/analyze	Analyze bureaucratic text
AI Services

The backend centralizes AI interaction through:

server/src/services/ai.service.js

Different workflows use dedicated services:

AI Service
   |
   +── Chat Service
   |
   +── RTI Service
   |
   +── Authority Service
   |
   +── Scheme Service
   |
   +── Document Service

This separation makes it easier to:

Maintain prompts
Add new civic workflows
Change AI models
Validate structured responses
Handle errors
Improve individual features independently
Database

NyaySarthi uses MongoDB Atlas with Mongoose.

The primary civic case model stores information such as:

Case title
Description
Category
Language
Status
Action plan
Authority
Documents
Timestamps

The backend can also operate without MongoDB during development using an in-memory fallback.

Without MongoDB:

Server
  ↓
In-memory storage
  ↓
Data lost after restart

With MongoDB:

Server
  ↓
MongoDB Atlas
  ↓
Persistent case data
Security

NyaySarthi includes several backend security mechanisms.

Helmet

Used to add security-related HTTP headers.

CORS

Controls which frontend applications can communicate with the backend.

Rate Limiting

AI and general API requests are rate limited to reduce abuse and
unnecessary API usage.

Environment Variables

Sensitive credentials are stored in environment variables rather
than source code.

Sensitive information includes:

AI API keys
MongoDB connection strings
Production credentials
Languages

NyaySarthi is designed for ordinary citizens and therefore supports:

English
Hindi

The interface and AI workflows can respond according to the
selected language.

The goal is to make civic information accessible beyond users
comfortable with English-only government terminology.

Installation
Requirements

Install:

Node.js
npm
MongoDB Atlas account
OpenRouter API key
Clone Repository
git clone <YOUR_GITHUB_REPOSITORY>
cd NyaySarthi
Install Frontend
cd client
npm install
Install Backend

Open another terminal:

cd server
npm install
Environment Variables
Backend

Create:

server/.env

Example:

PORT=5000
HOST=0.0.0.0

MONGODB_URI=your_mongodb_connection_string

AI_API_KEY=your_openrouter_api_key
AI_MODEL=your_openrouter_model

FRONTEND_URL=http://localhost:5173

NODE_ENV=development
Frontend

Create:

client/.env

Example:

VITE_API_URL=http://localhost:5000/api
Important

Never commit actual .env files.

Use .env.example files for documentation.

Running Locally
Start Backend
cd server
npm run dev

Backend runs on:

http://localhost:5000

Test:

http://localhost:5000/api/health
Start Frontend

Open another terminal:

cd client
npm run dev

Frontend runs on:

http://localhost:5173
Build Frontend

Before deployment:

cd client
npm run build

A successful build should complete without errors.

Testing
Health
curl http://localhost:5000/api/health
Chat
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Mere electricity bill bahut zyada aa gaya hai","language":"hi","conversationHistory":[]}'
RTI
curl -X POST http://localhost:5000/api/rti/generate \
  -H "Content-Type: application/json" \
  -d '{"language":"hi","department":"Municipal Corporation","location":"Lucknow, UP","purpose":"Road construction spending in ward 12","questions":["Total amount spent","Contractor names"]}'
Authority Finder
curl -X POST http://localhost:5000/api/authority/find \
  -H "Content-Type: application/json" \
  -d '{"message":"Mera electricity bill bahut zyada aa gaya","location":"Delhi","language":"hi"}'
Scheme Matcher
curl -X POST http://localhost:5000/api/schemes/match \
  -H "Content-Type: application/json" \
  -d '{"state":"UP","income":"180000","occupation":"farmer","familySize":"4","category":"OBC","language":"hi"}'
Document Analyzer
curl -X POST http://localhost:5000/api/documents/analyze \
  -H "Content-Type: application/json" \
  -d '{"text":"The applicant shall furnish documentary evidence establishing domicile within 30 days of this notice.","language":"en"}'
Production Deployment

Recommended architecture:

                    INTERNET
                       |
                       v
              +----------------+
              |     Vercel     |
              |    Frontend    |
              +-------+--------+
                      |
                    HTTPS
                      |
                      v
              +----------------+
              |     Render     |
              |     Backend    |
              +-------+--------+
                      |
             +--------+--------+
             |                 |
             v                 v
       MongoDB Atlas       OpenRouter
        Database              AI
Frontend

Recommended:

Vercel

Backend

Recommended:

Render

Database

MongoDB Atlas

AI

OpenRouter

Production Environment Variables
Frontend

Development:

VITE_API_URL=http://localhost:5000/api

Production:

VITE_API_URL=https://YOUR-BACKEND-URL/api

Example:

VITE_API_URL=https://nyaysarthi-api.onrender.com/api
Backend

Production:

PORT=<provided-by-host>
HOST=0.0.0.0

MONGODB_URI=your_mongodb_connection_string

AI_API_KEY=your_openrouter_api_key
AI_MODEL=your_openrouter_model

FRONTEND_URL=https://your-frontend-url.vercel.app

NODE_ENV=production
Important Deployment Notes
Never use localhost in production

This will work locally:

http://localhost:5000/api

But it will NOT work for users accessing your deployed website.

Production must use the deployed backend:

https://your-backend-domain/api
Never expose AI API keys in frontend

Do NOT write:

VITE_AI_API_KEY=...

The AI API key must remain on the backend.

Correct:

Frontend
    ↓
Backend
    ↓
OpenRouter

Incorrect:

Frontend
    ↓
OpenRouter directly
Backend must listen on the host-provided port

The backend should use:

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "0.0.0.0";

rather than permanently using:

app.listen(5000);
Trust and Safety

NyaySarthi deals with civic and legal information, so reliability
is important.

The platform is designed to:

Avoid presenting uncertain information as guaranteed fact
Mark information that requires verification
Avoid guaranteeing legal outcomes
Avoid guaranteeing scheme eligibility
Encourage official-source verification
Provide disclaimers for AI-generated guidance
Avoid replacing professional legal advice

AI-generated content should always be reviewed before being used
for an important legal or government application.

Known Limitations
1. AI-generated information

AI responses may contain errors or outdated information.

Important information should be verified through official sources.

2. Government authority information

Government departments and responsible authorities can vary by
state, city and jurisdiction.

Authority information should therefore be verified before filing
a complaint or application.

3. Scheme eligibility

A scheme match does not mean guaranteed eligibility.

Final eligibility is determined by the relevant government
authority and current scheme rules.

4. No authentication

The current hackathon MVP does not implement a complete
authentication and authorization system.

This can be added in a future version.

5. Document uploads

The current document analysis workflow primarily works with text.

Future versions can support:

PDF upload
OCR
Image processing
Automatic document extraction
6. AI API limits

The application depends on the selected AI provider's API limits
and availability.

Future Scope

NyaySarthi can be expanded into a larger civic assistance platform.

1. Verified Government Sources

Connect AI responses with verified official government sources.

AI
 ↓
Official Government Sources
 ↓
Verified Information
 ↓
Citizen
2. Official Authority Directory

Create a verified database containing:

Departments
Offices
Designations
Jurisdiction
Official contact details
Official websites
3. OCR

Allow citizens to upload:

Government notices
Letters
PDFs
Scanned documents
Images

NyaySarthi can extract and explain the information automatically.

4. Voice Assistant

Allow citizens to speak naturally instead of typing.

This can be especially useful for users who are less comfortable
with digital interfaces.

5. Regional Languages

Expand beyond Hindi and English to support more Indian languages.

Potential languages include:

Bengali
Marathi
Tamil
Telugu
Kannada
Gujarati
Punjabi
Malayalam
Odia
6. Conversational Form Filling

NyaySarthi can ask questions conversationally and populate
government forms automatically.

Citizen Answers Questions
          ↓
AI Extracts Information
          ↓
Official Form Fields
          ↓
Completed Draft
7. Application Tracking

Future versions can help citizens track:

Complaint number
Application status
Deadlines
Follow-up dates
Required actions
8. Government Portal Integration

Future versions can integrate with official government portals
where APIs or permitted integrations are available.

Impact

NyaySarthi aims to make civic and legal information:

Accessible

Citizens can communicate naturally rather than searching through
complex government websites.

Understandable

Complicated terminology is converted into simple language.

Actionable

The system focuses on what the citizen should do next.

Inclusive

Hindi and English support helps reach citizens who may not be
comfortable with English-only systems.

Structured

Different civic problems are converted into specialized workflows
such as RTI generation, authority finding and scheme matching.

Hackathon Context
Hackathon

OOSC 4.0

Problem Statement

AI for Civic and Legal Empowerment

Category

Civic Tech, Legal Access & Government Transparency

Project

NyaySarthi

Core Innovation

The central innovation of NyaySarthi is the transformation of
bureaucratic complexity into an actionable citizen journey.

              COMPLEX SYSTEM
                    |
                    v
             Citizen Problem
                    |
                    v
              NyaySarthi AI
                    |
        +-----------+-----------+
        |           |           |
        v           v           v
      Rights     Authority    Scheme
        |           |           |
        +-----------+-----------+
                    |
                    v
              RTI / Document
                    |
                    v
               Action Plan
                    |
                    v
                 CITIZEN
Vision

NyaySarthi aims to make civic and legal empowerment more accessible
by reducing the knowledge barrier between citizens and government
systems.

The long-term vision is:

A citizen should be able to describe a problem in their own
language and receive a clear, trustworthy and actionable path
toward resolving it.

Team

Project: NyaySarthi

Focus: AI for Civic and Legal Empowerment

Built as a hackathon project with a focus on practical citizen
impact, accessibility and action-oriented AI.

Disclaimer

NyaySarthi provides AI-based informational guidance and does not
constitute professional legal advice.

AI-generated information may contain errors or become outdated.

Citizens should verify important information, deadlines, authority
details, eligibility requirements and application procedures through
relevant official government sources before taking action.

NyaySarthi does not guarantee any legal, administrative or
government outcome.


### Before you commit

Change only this line in the README:

```text
<YOUR_GITHUB_REPOSITORY>

to your actual GitHub repository URL.

Then run:

git add README.md
git commit -m "docs: add complete NyaySarthi documentation"
git push origin main

Do not put your .env, MongoDB URI, OpenRouter API key, or any other secret into this README or GitHub.
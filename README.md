🚀 Quick AI

Quick AI is a full-stack AI-powered platform that enables users to generate content, edit images, review resumes, and more — all with a modern UI and scalable backend.

✨ Features

🔐 User Authentication (Clerk-based login & signup)

🤖 AI Tools

Blog Title Generator

Article Writer

Resume Reviewer

Image Generator

Background/Object Removal

📊 Dashboard for managing creations

📂 Cloud Storage Integration with Cloudinary

🌐 Fully Deployable on Vercel (Server + Client)

🛠️ Tech Stack
Frontend

React + Vite

Tailwind CSS

Axios

Backend

Node.js + Express

Neon DB (Database)

Clerk (Authentication)

Cloudinary (Media Storage)

Multer (File Uploads)

Deployment

Vercel (both frontend & backend)

📦 Dependencies & Their Roles
Backend (Server/)

express → Web framework for building REST APIs

neon-db → Connects to Neon DB for data storage and management

@clerk/clerk-sdk-node → Clerk SDK for user authentication

bcryptjs → Password hashing for secure user authentication (if needed in certain scenarios)

multer → Handles file uploads (images, documents)

cloudinary → Media storage & image processing

cors → Enables cross-origin requests (frontend ↔ backend)

dotenv → Loads environment variables from .env

nodemon (dev) → Auto-restarts server on file changes

Frontend (client/)

react → Frontend library for building UI

react-dom → Renders React components to the DOM

react-router-dom → Client-side routing (navigation)

axios → HTTP client for API requests

tailwindcss → Utility-first CSS framework for styling

vite → Fast development build tool

eslint & prettier (dev) → Code linting & formatting for consistency

📂 Project Structure
Quick_AI-master/
│── Server/                 # Backend API
│   ├── Controller/          # User & AI controllers
│   ├── Middleware/          # Authentication middleware (Clerk)
│   ├── Routes/              # API route definitions
│   ├── config/              # DB & Cloudinary configs
│   ├── server.js            # Main entry point
│   └── package.json         # Backend dependencies
│
│── client/                  # Frontend app
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── Components/      # UI Components
│   │   ├── Pages/           # Application pages
│   │   ├── assets/          # Icons & images
│   │   ├── App.jsx          # App root
│   │   └── main.jsx         # React entry
│   └── package.json         # Frontend dependencies
└── README.md (this file)

⚙️ Installation
1. Clone the repo
git clone https://github.com/yourusername/Qucik_AI.git
cd Qucik_AI-master

2. Setup Backend
cd Server
npm install


Create a .env file inside Server/ with:

PORT=5000
NEON_DB_URI=your_neon_db_connection_string
CLERK_FRONTEND_API=your_clerk_frontend_api
CLERK_API_KEY=your_clerk_api_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


Run the server:

npm start

3. Setup Frontend
cd ../client
npm install
npm run dev

▶️ Running the App

Frontend: http://localhost:5173

Backend API: http://localhost:5000

🌍 Deployment on Vercel

Deploy the Server folder as a separate Vercel project (API backend).

Deploy the Client folder as another Vercel project (frontend).

In the Client .env, configure:

VITE_API_URL=https://your-backend.vercel.app

📡 API Endpoints
User Routes (/api/user)

POST /signup → Register a new user (via Clerk)

POST /login → Authenticate user (via Clerk)

GET /profile → Get user profile (auth required, via Clerk)

AI Routes (/api/ai)

POST /generate-text → Generate blog/article

POST /review-resume → Resume analysis

POST /generate-image → AI image generation

POST /remove-background → Remove background from image

🤝 Contributing

Fork the repo

Create a feature branch (git checkout -b feature-name)

Commit changes (git commit -m "Add feature")

Push (git push origin feature-name)

Open a Pull Request

📜 License

This project is licensed under the MIT License.

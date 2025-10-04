# 🚀 Quick AI

Quick AI is a full-stack AI-powered platform that enables users to generate content, edit images, review resumes, and more — all with a modern UI and scalable backend.

## ✨ Features

* 🔐 **User Authentication** (JWT-based login & signup)
* 🤖 **AI Tools**

  * Blog Title Generator
  * Article Writer
  * Resume Reviewer
  * Image Generator
  * Background/Object Removal
* 📊 **Dashboard** for managing creations
* 📂 **Cloud Storage Integration** with Cloudinary
* 🌐 **Fully Deployable on Vercel** (Server + Client)

---

## 🛠️ Tech Stack

### Frontend

* React + Vite
* Tailwind CSS
* Axios

### Backend

* Node.js + Express
* MongoDB + Mongoose
* JWT Authentication
* Cloudinary (media storage)
* Multer (file uploads)

### Deployment

* Vercel (both frontend & backend)

---

## 📦 Dependencies & Their Roles

### **Backend (Server/)**

* **express** → Web framework for building REST APIs
* **mongoose** → ODM for MongoDB, schema management
* **jsonwebtoken (JWT)** → Token-based authentication
* **bcryptjs** → Password hashing for secure user authentication
* **multer** → Handles file uploads (images, documents)
* **cloudinary** → Media storage & image processing
* **cors** → Enables cross-origin requests (frontend ↔ backend)
* **dotenv** → Loads environment variables from `.env`
* **nodemon** (dev) → Auto-restarts server on file changes

### **Frontend (client/)**

* **react** → Frontend library for building UI
* **react-dom** → Renders React components to the DOM
* **react-router-dom** → Client-side routing (navigation)
* **axios** → HTTP client for API requests
* **tailwindcss** → Utility-first CSS framework for styling
* **vite** → Fast development build tool
* **eslint & prettier** (dev) → Code linting & formatting for consistency

---

## 📂 Project Structure

```
Qucik_AI-master/
│── Server/                 # Backend API
│   ├── Controller/          # User & AI controllers
│   ├── Middleware/          # Authentication middleware
│   ├── Routes/              # API route definitions
│   ├── config/              # DB & Cloudinary configs
│   ├── server.js            # Main entry point
│   └── package.json         
│
│── client/                  # Frontend app
│   ├── public/              # Static assets
│   ├── src/                 
│   │   ├── Components/      # UI Components
│   │   ├── Pages/           # Application pages
│   │   ├── assets/          # Icons & images
│   │   ├── App.jsx          # App root
│   │   └── main.jsx         # React entry
│   └── package.json         
│
└── README.md (this file)
```

---

## ⚙️ Installation

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/Qucik_AI.git
cd Qucik_AI-master
```

### 2. Setup Backend

```bash
cd Server
npm install
```

Create a `.env` file inside `Server/` with:

```
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run the server:

```bash
npm start
```

### 3. Setup Frontend

```bash
cd ../client
npm install
npm run dev
```

---

## ▶️ Running the App

* Frontend: `http://localhost:5173`
* Backend API: `http://localhost:5000`

---

## 🌍 Deployment on Vercel

1. Deploy **Server** folder as a separate Vercel project (API backend).
2. Deploy **Client** folder as another Vercel project (frontend).
3. In Client `.env`, configure:

   ```
   VITE_API_URL=https://your-backend.vercel.app
   ```

---

## 📡 API Endpoints

### User Routes (`/api/user`)

* `POST /signup` → Register a new user
* `POST /login` → Authenticate user
* `GET /profile` → Get user profile (auth required)

### AI Routes (`/api/ai`)

* `POST /generate-text` → Generate blog/article
* `POST /review-resume` → Resume analysis
* `POST /generate-image` → AI image generation
* `POST /remove-background` → Remove background from image

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature-name`)
3. Commit changes (`git commit -m "Add feature"`)
4. Push (`git push origin feature-name`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

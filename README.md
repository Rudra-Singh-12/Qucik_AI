# 🚀 Quick AI

**Quick AI** is a full-stack **AI-powered platform** that empowers users to generate content, edit images, review resumes, and more — featuring a **modern UI** and a **scalable backend**.

---

## ✨ Features

### 🔐 User Authentication

* Clerk-based secure login & signup

### 🤖 AI Tools

* **Blog Title Generator** – Generate catchy blog titles instantly
* **Article Writer** – Create engaging articles powered by AI
* **Resume Reviewer** – Get instant feedback on resumes
* **Image Generator** – Generate high-quality AI images
* **Background/Object Removal** – Smart background remover

### 📊 Dashboard

* Manage and organize all your AI creations with ease

### 📂 Cloud Storage

* Integrated with **Cloudinary** for storing and optimizing media assets

### 🌐 Deployment

* Fully deployable on **Vercel** for both server and client

---

## 🛠️ Tech Stack

### 🖥️ Frontend

* **React + Vite**  → Modern frontend setup for high performance
* **Tailwind CSS**  → Utility-first CSS framework for responsive design
* **Axios**  → Simplified HTTP requests

### ⚙️ Backend

* **Node.js + Express**  → RESTful API framework
* **Neon DB**  → PostgreSQL-based scalable database
* **Clerk**  → Authentication & user management
* **Cloudinary**  → Media storage & processing
* **Multer**  → File upload handling

### ☁️ Deployment

* **Vercel** → Deployment platform for both backend and frontend

---

## 📦 Dependencies Overview

### 🔧 Backend (`/Server`)

| Package                 | Role                                    |
| ----------------------- | --------------------------------------- |
| `express`               | Web framework for building REST APIs    |
| `neon-db`               | Connects to Neon DB for data storage    |
| `@clerk/clerk-sdk-node` | Clerk SDK for user authentication       |
| `bcryptjs`              | Secure password hashing (optional)      |
| `multer`                | File upload management                  |
| `cloudinary`            | Image processing & cloud storage        |
| `cors`                  | Enables frontend-backend communication  |
| `dotenv`                | Loads environment variables from `.env` |
| `nodemon`               | Auto-restarts server during development |

### 💻 Frontend (`/client`)

| Package               | Role                              |
| --------------------- | --------------------------------- |
| `react`               | Build dynamic UI components       |
| `react-dom`           | Renders React components to DOM   |
| `react-router-dom`    | Client-side routing               |
| `axios`               | HTTP client for API communication |
| `tailwindcss`         | Utility-first styling             |
| `vite`                | Build tool for fast development   |
| `eslint` & `prettier` | Linting & formatting tools        |

---

## 📂 Project Structure

```
Quick_AI-master/
│
├── Server/                   # Backend API
│   ├── Controller/            # Handles AI & user logic
│   ├── Middleware/            # Authentication middleware (Clerk)
│   ├── Routes/                # API route definitions
│   ├── config/                # DB & Cloudinary configs
│   ├── server.js              # Main entry point
│   └── package.json           # Backend dependencies
│
├── client/                    # Frontend app
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── Components/        # UI components
│   │   ├── Pages/             # Application pages
│   │   ├── assets/            # Icons & images
│   │   ├── App.jsx            # App root
│   │   └── main.jsx           # React entry point
│   └── package.json           # Frontend dependencies
│
└── README.md                  # Documentation
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/Quick_AI.git
cd Quick_AI-master
```

### 2️⃣ Setup Backend

```bash
cd Server
npm install
```

Create a `.env` file inside the `Server/` directory:

```env
PORT=5000
NEON_DB_URI=your_neon_db_connection_string
CLERK_FRONTEND_API=your_clerk_frontend_api
CLERK_API_KEY=your_clerk_api_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run the backend:

```bash
npm start
```

### 3️⃣ Setup Frontend

```bash
cd ../client
npm install
npm run dev
```

---

## ▶️ Running the App

| Service     | URL                                            |
| ----------- | ---------------------------------------------- |
| Frontend    | [http://localhost:5173](http://localhost:5173) |
| Backend API | [http://localhost:5000](http://localhost:5000) |

---

## 🌍 Deployment on Vercel

1. **Deploy the Server** folder as a separate Vercel project (API backend).
2. **Deploy the Client** folder as another Vercel project (frontend).

Add this in the Client `.env` file:

```env
VITE_API_URL=https://your-backend.vercel.app
```

---

## 📡 API Endpoints

### 👤 User Routes (`/api/user`)

| Method | Endpoint   | Description                           |
| ------ | ---------- | ------------------------------------- |
| POST   | `/signup`  | Register a new user (Clerk)           |
| POST   | `/login`   | Authenticate user (Clerk)             |
| GET    | `/profile` | Retrieve user profile (Auth required) |

### 🤖 AI Routes (`/api/ai`)

| Method | Endpoint             | Description                |
| ------ | -------------------- | -------------------------- |
| POST   | `/generate-text`     | Generate blog or article   |
| POST   | `/review-resume`     | Resume analysis & feedback |
| POST   | `/generate-image`    | AI image generation        |
| POST   | `/remove-background` | Remove image background    |

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create a new branch**

   ```bash
   git checkout -b feature-name
   ```
3. **Commit your changes**

   ```bash
   git commit -m "Add new feature"
   ```
4. **Push your branch**

   ```bash
   git push origin feature-name
   ```
5. **Open a Pull Request**

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 💡 Acknowledgements

Special thanks to **Clerk**, **Cloudinary**, **Neon**, and **Vercel** for making this project possible.

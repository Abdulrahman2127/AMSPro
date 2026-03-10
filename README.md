# 📝 AMS Pro – Next-Gen Article Management System

![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![EJS](https://img.shields.io/badge/ejs-%23B4CA65.svg?style=for-the-badge&logo=html5&logoColor=white)

**AMS Pro** is a sophisticated full-stack blogging platform built for high performance and data integrity. Featuring a sleek **Glassmorphism Dark UI**, it leverages **Node.js, Express, and MongoDB** with a clean **MVC** architecture.

---

## 📸 Gallery (UI Showcase)

<p align="center">
  <img src="public/img/Landing%20Page.png" width="48%" alt="Landing Page">
  <img src="public/img/Command%20Center.png" width="48%" alt="Command Center">
</p>

<p align="center">
  <img src="public/img/Identity%20Hub.png" width="48%" alt="Identity Hub">
  <img src="public/img/User%20Profile.png" width="48%" alt="User Profile">
</p>

---

## ✨ Key Features

### 👤 Identity Hub & Security
- **Secure Authentication:** JWT-based login using `checkToken.js` and `authMiddleware.js`.
- **Account Management:** Full profile control (Change Password, Update Bio, Email updates).
- **Profile Customization:** Dynamic **Avatar** and **Cover Image** uploads.
- **Danger Zone:** Secure account deletion with cascading removal of all related articles.

### 📝 Content Management
- **Command Center:** Centralized dashboard to manage your digital realm.
- **Full CRUD:** Seamlessly Create, Read, Edit, and Delete articles.
- **Engagement:** Real-time like system tracking interactions across the platform.

### 💾 Portability
- **PDF & Print Ready:** Optimized layouts for downloading articles or printing directly from the browser.

---

## 🛠 Tech Stack

- **Backend:** Node.js & Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (Stored in secure cookies) & Bcrypt hashing
- **File Handling:** Multer for profile and cover images
- **Frontend:** EJS Template Engine with Custom CSS (Dark Mode)

---

## 📂 Project Structure


```text
PROJECT-DB2
├── Middleware/         # authMiddleware.js, checkToken.js
├── models/             # articleSchema.js, usersSchema.js
├── routes/             # account.js, articles.js, auth.js
├── uploads/            # User-uploaded images (Avatars/Covers)
├── views/              # EJS Templates
│   ├── Components/     # Reusable partials (e.g., datalteam.ejs)
│   └── ...             # home.ejs, profileUser.ejs, etc.
├── public/             # Static CSS & Client-side JS
├── app.js              # Main Server Entry Point
├── .env                # Environment Variables
└── package.json        # Dependencies & Scripts

🚀 Getting Started

1. Clone the Repo: git clone https://github.com/Abdulrahman2127/AMSPro?tab=readme-ov-file
2. Install Dependencies: npm install
3. Setup Environment: Configure your .env with MONGODB_URL and JWT_SECRET.
4. Run Server: npm start

👨‍💻 Author
Abdulrahman Backend Developer | Node.js • Express • MongoDB
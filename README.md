# UserAuthBE – User Authentication Backend

A RESTful authentication backend built using Node.js, Express.js, and MongoDB. This project provides user registration, login, forgot password, and password reset functionality with secure password hashing, JWT authentication, and email integration.

## 🚀 Features

- **User Registration** – Register users with name, email, and password.
- **User Login** – Authenticate users with email and password.
- **Password Encryption** – Hash passwords using bcrypt.
- **JWT Authentication** – Generate and verify JSON Web Tokens.
- **Forgot Password** – Send password reset emails.
- **Password Reset** – Reset password using a reset token.
- **MongoDB Integration** – Store user data using MongoDB and Mongoose.
- **Email Service** – Send reset password emails using Nodemailer.
- **REST API** – Handle authentication requests through RESTful endpoints.

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- Nodemailer
- dotenv

## 📂 Project Structure

```text
UserAuthBE/
├── controllers/
│   └── auth.controller.js
├── models/
│   └── user.schema.js
├── routes/
│   └── auth.routes.js
├── services/
│   └── email.service.js
├── middleware/
├── app.js
├── server.js
├── .env
└── package.json
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |
| POST | `/api/auth/forgotpassword` | Send password reset email |
| PUT | `/api/auth/changepassword` | Change password using reset token |

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/farukyazir/UserAuthBE.git
```

### 2. Navigate to the project

```bash
cd UserAuthBE
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

### 5. Start the development server

```bash
npm run dev
```

## 🔐 Authentication Workflow

1. Users register with their name, email, and password.
2. Passwords are hashed using bcrypt before storing in MongoDB.
3. Users log in using their email and password.
4. The backend validates credentials and generates a JWT.
5. Users request a password reset using their registered email.
6. A reset token is sent through email.
7. Users reset their password using the token.

## 🔒 Security

- Passwords are stored as hashed values.
- JWT is used for token-based authentication.
- Environment variables are used for sensitive configuration.
- Password reset is handled through email verification.

## 🎯 Project Purpose

This project was developed to practice backend development, REST API design, authentication, password security, JWT implementation, MongoDB integration, and email services using Node.js and Express.

## 👨‍💻 Author

**Faruk Yazir**

GitHub: [@farukyazir](https://github.com/farukyazir)

---

⭐ If you find this project useful, feel free to star the repository.

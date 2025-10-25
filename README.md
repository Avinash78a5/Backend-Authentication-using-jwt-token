🛡️ JWT Authentication using Express

This project demonstrates how JWT (JSON Web Token) authentication works in Node.js using Express.
It allows users to sign up, log in, and access protected routes securely without using a database.

📘 Features

🔑 User Signup and Login (stored temporarily in memory)

🪪 JWT Token generation on login

🔒 Protected route accessible only with a valid JWT

⚙️ Simple backend setup using Express

🧰 Tested using Postman (no frontend or database required)

🧠 What is JWT?

JWT (JSON Web Token) is a compact way to securely transmit information between a client and a server.
When a user logs in, the server creates a token signed with a secret key and sends it back to the client.
The client must include this token in the Authorization header (with the keyword Bearer) to access protected routes.

🏗️ Project Structure
JWT-authorization/
│
├── index.js        # Main Express server file
├── package.json     # Project dependencies and scripts
└── README.md        # Project documentation

⚙️ Setup Instructions
1. Clone the Repository
git clone https://github.com/avinash782/JWT-authorization.git
cd JWT-authorization

2. Install Dependencies
npm install express jsonwebtoken bcrypt

3. Run the Server
node index.js


Server runs on http://localhost:3000



🧩 How JWT Works in This Project

When you login, a JWT token is created using your username and a secret key.

The token is sent to the client (Postman or frontend).

When you access /profile, the token is sent back in the Authorization header.

The middleware function verifies the token using the secret key.

If valid → you get access.
If invalid or missing → you get an "Unauthorized" error.

//Include the token when you visit /profile after logging in and include in the Authorization Header
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

 
Example Middleware (JWT Verification Flow)

Extracts token from header

Verifies it using secret key

Attaches user data (like username) to req.user

Passes control to the next route handler

🧰 Tools Used

Node.js – runtime environment

Express.js – web framework

jsonwebtoken – library for generating and verifying JWT

Postman – API testing tool

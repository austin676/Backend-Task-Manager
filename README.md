Postman collection is included in /postman folder for API testing.
# Backend Developer (Intern) – Assignment

## Project Overview

This project is a **secure and scalable REST API** built as part of a Backend Developer Intern assignment. The application provides user authentication, role-based access control, and CRUD operations on a secondary entity (Tasks). A basic frontend (optional) can consume these APIs for demonstration.

The primary focus of this project is **backend design, security, and scalability**.

---

## Tech Stack

### Backend

* **Node.js** – Runtime environment
* **Express.js** – Web framework
* **MongoDB Atlas** – Cloud NoSQL database
* **Mongoose** – ODM for MongoDB
* **JWT (JSON Web Tokens)** – Authentication
* **bcryptjs** – Password hashing

### Tools

* **Postman** – API testing & documentation
* **GitHub** – Version control

---

## Features Implemented

### Authentication & Authorization

* User registration with hashed passwords
* User login with JWT token generation
* Secure JWT-based authentication middleware
* Role-based access control (User / Admin)

### Task Management (CRUD)

* Create task (authenticated user)
* Read user-specific tasks
* Update task
* Delete task

### Admin Features

* Admin-only API to fetch **all tasks across all users**
* Role verification using middleware

### Security

* Password hashing using bcrypt
* JWT-based stateless authentication
* Protected routes using middleware
* Role-based authorization

---

## Project Structure

```
backend/
 ├── src/
 │   ├── config/
 │   │   └── db.js
 │   ├── controllers/
 │   │   ├── auth.controller.js
 │   │   └── task.controller.js
 │   ├── middlewares/
 │   │   ├── auth.middleware.js
 │   │   └── role.middleware.js
 │   ├── models/
 │   │   ├── User.js
 │   │   └── Task.js
 │   ├── routes/
 │   │   ├── auth.routes.js
 │   │   └── task.routes.js
 │   ├── app.js
 │   └── server.js
 ├── postman/
 │   └── Backend_Intern_Assignment.postman_collection.json
 ├── .env
 ├── package.json
 └── README.md
```

---

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGO_URI=<MongoDB_Atlas_Connection_String>
JWT_SECRET=<your_secret_key>
```

---

## API Endpoints

### Auth APIs

| Method | Endpoint              | Description          |
| ------ | --------------------- | -------------------- |
| POST   | /api/v1/auth/register | Register new user    |
| POST   | /api/v1/auth/login    | Login user & get JWT |

### Task APIs (User)

| Method | Endpoint          | Description    |
| ------ | ----------------- | -------------- |
| POST   | /api/v1/tasks     | Create task    |
| GET    | /api/v1/tasks     | Get user tasks |
| PUT    | /api/v1/tasks/:id | Update task    |
| DELETE | /api/v1/tasks/:id | Delete task    |

### Task APIs (Admin)

| Method | Endpoint                | Description                |
| ------ | ----------------------- | -------------------------- |
| GET    | /api/v1/tasks/admin/all | Get all tasks (admin only) |

---

## API Documentation

A complete **Postman collection** is included in the `/postman` folder.

This collection demonstrates:

* Authentication flow
* JWT usage via Authorization headers
* User and Admin protected APIs

---

## How to Run Locally

```bash
npm install
npx nodemon src/server.js
```

Server will start at:

```
http://localhost:5000
```

---

## Scalability & Future Improvements

This backend is designed with scalability in mind:

* **Stateless Authentication**: JWT allows horizontal scaling without session storage
* **Modular Architecture**: Routes, controllers, and middleware are decoupled
* **Database Scalability**: MongoDB Atlas supports replication and sharding

### Future Enhancements

* Redis caching for frequently accessed data
* Rate limiting for APIs
* Dockerized deployment
* Microservices-based architecture
* CI/CD pipeline integration
* Centralized logging and monitoring

---

## Conclusion

This project demonstrates secure backend development practices, clean architecture, and real-world authentication and authorization patterns. It is designed to be easily extendable for future requirements.

---

**Author:** Austin

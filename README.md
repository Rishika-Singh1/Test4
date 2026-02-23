# NewTest4 – Backend Practice Project

This project contains 5 backend practice problems implemented using Node.js, Express.js, and MongoDB Atlas. Each problem is placed in a separate folder and can be run independently.

## Folder Structure

NewTest4  
Problem1 – Express CRUD using in-memory data  
Problem2 – Middleware (Logger and Validation)  
Problem3 – Cookies Visit Counter  
Problem4 – Role-Based Access Control (Admin / Client)  
Problem5 – MongoDB Atlas CRUD for Products  

## Prerequisites

- Node.js and npm installed  
- Internet connection (for MongoDB Atlas in Problem5)  
- Thunder Client or Postman for testing APIs  

Check versions using:

```bash
node -v
npm -v
```

## How to Run Any Problem

1. Open terminal in the NewTest4 folder  
2. Go into any problem folder, for example:

```bash
cd Problem2
```

3. Install dependencies:

```bash
npm install
```

4. Run the server:

```bash
node index.js
```

5. The server will start on:

```bash
http://localhost:3000
```


## Problem 1: Student CRUD (In-Memory)

This problem uses Express.js and a static in-memory array of students.

APIs:
- GET /students – Get all students  
- GET /students/:id – Get student by ID  
- POST /students – Add new student  
- PUT /students/:id – Update student  
- DELETE /students/:id – Delete student  

## Problem 2: Middleware (Logger and Validation)

This problem demonstrates middleware usage in Express.js.

Features:
- Logger middleware logs request method and URL  
- Validation middleware checks request body for POST requests  
- Uses next() properly  
- If invalid input is sent, request is rejected with an error message  

Test APIs:
- GET /students  
- POST /students with valid JSON  
- POST /students with missing fields (returns validation error)  

## Problem 3: Cookies Visit Counter

This problem uses Express.js and cookie-parser to track user visits.

APIs:
- GET /visit  
  - If visitCount cookie does not exist, it is set to 1  
  - If it exists, it is incremented by 1  
  - Response shows how many times the user visited the page  

- GET /reset  
  - Clears the visitCount cookie and resets the counter  

Example response:

```bash
You have visited this page 3 times
```


## Problem 4: Role-Based Access Control

This problem implements simple role-based access using Express.js.

APIs:
- GET /login/admin – Login as admin  
- GET /login/client – Login as client  
- GET /dashboard  
  - If logged in as admin → "Welcome Admin"  
  - If logged in as client → "Welcome Client"  
  - If not logged in → Error  
- GET /logout – Logs out the user  

After logout, the dashboard route is not accessible.

## Problem 5: MongoDB Atlas CRUD (Products)

This problem uses Express.js, Mongoose, and MongoDB Atlas.

Product Model:

```bash
{
name: String,
price: Number,
category: String
}
```

APIs:
- GET /products – Get all products  
- POST /products – Add new product  
- PUT /products/:id – Update product by ID  
- DELETE /products/:id – Delete product by ID  

Database used: MongoDB Atlas (Cloud)

## Testing the APIs

Use Thunder Client or Postman.

Example POST body:

```bash
{
"name": "Pen Drive",
"price": 600,
"category": "Electronics"
}
```


## Common Commands

Install dependencies:

```bash
npm install
```

Run server:

```bash
node index.js
```


## Learning Outcomes

- Express.js REST APIs  
- Middleware and next()  
- Cookie handling  
- Role-based access control  
- MongoDB Atlas connection  
- Mongoose schemas and models  
- CRUD operations  
- API testing using Thunder Client or Postman  

## Author

Rishika Singh




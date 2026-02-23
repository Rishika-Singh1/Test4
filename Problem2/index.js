const express = require("express");
const app = express();

app.use(express.json());

// ✅ Static data
let students = [
  { id: 1, name: "Alice", age: 21, course: "Math" },
  { id: 2, name: "Bob", age: 22, course: "Physics" }
];

// ✅ Logger Middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // move to next middleware/route
};

// ✅ Validation Middleware
const validateStudent = (req, res, next) => {
  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.status(400).json({ message: "Invalid input. All fields are required." });
  }

  next(); // input is valid, continue
};

// Use logger middleware for all routes
app.use(logger);

// ✅ Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// ✅ Add new student (with validation middleware)
app.post("/students", validateStudent, (req, res) => {
  const { name, age, course } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
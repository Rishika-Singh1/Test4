const express = require("express");
const app = express();

app.use(express.json());

// This will store who is currently logged in
// null = nobody logged in
// "admin" or "client" = logged in user role
let currentUser = null;

// ✅ Login route
// Example: /login/admin or /login/client
app.get("/login/:role", (req, res) => {
  const role = req.params.role;

  if (role !== "admin" && role !== "client") {
    return res.status(400).json({ message: "Invalid role. Use admin or client." });
  }

  currentUser = role;
  res.json({ message: `${role} LoggedIn` });
});

// ✅ Dashboard route (protected)
app.get("/dashboard", (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ message: "Not logged in. Please login first." });
  }

  if (currentUser === "admin") {
    res.json({ message: "Welcome Admin" });
  } else if (currentUser === "client") {
    res.json({ message: "Welcome Client" });
  }
});

// ✅ Logout route
app.get("/logout", (req, res) => {
  currentUser = null;
  res.json({ message: "Logged out" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
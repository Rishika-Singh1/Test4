const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

// Middleware
app.use(cookieParser());

// ✅ Visit route
app.get("/visit", (req, res) => {
  let count = req.cookies.visitCount;

  if (!count) {
    count = 1;
  } else {
    count = parseInt(count) + 1;
  }

  // Set / update cookie
  res.cookie("visitCount", count);

  res.json({
    message: `You have visited this page ${count} times`
  });
});

// ✅ Reset route
app.get("/reset", (req, res) => {
  res.clearCookie("visitCount");
  res.json({
    message: "Visit count reset"
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
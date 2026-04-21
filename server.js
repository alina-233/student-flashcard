const express = require("express");
const app = express();

// ✅ CORS FIX (must be first)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

app.use(express.json());

// static folder
app.use("/uploads", express.static("uploads"));

// routes
const studentRoutes = require("./routes/student");
app.use("/api", studentRoutes);

// start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
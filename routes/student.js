const express = require("express");
const router = express.Router();

const multer = require("multer");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");

const SECRET = "mysecretkey";

// =====================
// Multer Configuration
// =====================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

// =====================
// Temporary Database
// =====================
let students = [];

// =====================
// 🔐 LOGIN ROUTE
// =====================
router.post("/login", (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ message: "Username is required" });
  }

  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });

  res.json({ token });
});

// =====================
// 📸 ADD STUDENT + PHOTO
// =====================
router.post("/add-student", auth, upload.single("photo"), (req, res) => {
  try {
    const { name, studentId, course, college } = req.body;

    // Validation
    if (!name || !studentId || !course || !college) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Photo is required" });
    }

    const student = {
      name,
      studentId,
      course,
      college,
      photo: req.file.filename
    };

    students.push(student);

    res.json({
      message: "Student added successfully",
      student
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// =====================
// 📇 GET STUDENT (FLASH CARD)
// =====================
router.get("/student/:id", auth, (req, res) => {
  const student = students.find(
    s => s.studentId === req.params.id
  );

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

// =====================
module.exports = router;
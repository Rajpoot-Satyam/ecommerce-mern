import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mysql from "mysql2";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import adminAuth from "./middleware/adminAuth.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ======================
// MYSQL CONNECTION
// ======================
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Satyam@123',
  database: 'ecommerce'
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});

// ======================
// TEST ROUTE
// ======================
app.get("/", (req, res) => {
  res.send("Backend is working...");
});

// ======================
// REGISTER USER
// ======================
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  // Check if user exists
  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json({ message: "Database error" });
      if (result.length > 0) {
        return res.status(409).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert user
      db.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, hashedPassword],
        (err, result) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ message: "Database error" });
          }

          // Get the inserted user
          db.query("SELECT * FROM users WHERE id = ?", [result.insertId], (err, users) => {
            if (err || users.length === 0) {
              return res.status(500).json({ message: "User retrieval error" });
            }

            const user = users[0];
            const token = jwt.sign(
              { id: user.id, email: user.email, role: user.role },
              "SECRET_KEY",
              { expiresIn: "1d" }
            );

            res.status(201).json({
              message: "User registered successfully",
              token,
              role: user.role
            });
          });
        }
      );
    }
  );
});

// ======================
// LOGIN USER
// ======================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (result.length === 0) return res.status(401).json({ message: "Invalid credentials" });

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role
    });
  });
});

// ======================
// ADMIN DASHBOARD
// ======================
app.get("/admin/dashboard", adminAuth, (req, res) => {
  res.json({
    message: "Welcome Admin",
    admin: req.user.email
  });
});

// ======================
// PRODUCTS ROUTES
// ======================
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

app.get("/products/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM products WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) return res.status(404).json({ error: "Product not found" });
    res.json(results[0]);
  });
});

// ======================
// START SERVER
// ======================
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});

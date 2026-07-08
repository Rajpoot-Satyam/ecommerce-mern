const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ==========================
// Register User
// ==========================
const registerUser = (req, res) => {
    const { name, email, password } = req.body;

    bcrypt.hash(password, 10, (err, hash) => {
        if (err) {
            return res.status(500).json({ message: "Password hashing failed" });
        }

        const sql =
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

        db.query(sql, [name, email, hash], (err, result) => {
            if (err) {
                return res.status(500).json({ message: "User already exists or DB error" });
            }

            // ✅ Explicit status + JSON
            res.status(201).json({
                message: "User registered successfully"
            });
        });
    });
};

// ==========================
// Login User
// ==========================
const loginUser = (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: "Database error" });
            }

            if (results.length === 0) {
                return res.status(404).json({ message: "User not found" });
            }

            bcrypt.compare(password, results[0].password, (err, match) => {
                if (err) {
                    return res.status(500).json({ message: "Password compare error" });
                }

                if (!match) {
                    return res.status(401).json({ message: "Wrong password" });
                }

                const token = jwt.sign(
                    { id: results[0].id },
                    process.env.JWT_SECRET,
                    { expiresIn: "1d" }
                );

                // 🔐 Do NOT send password to frontend
                const user = { ...results[0] };
                delete user.password;

                // ✅ THIS fixes redirect
                res.status(200).json({
                    message: "Login successful",
                    token,
                    user
                });
            });
        }
    );
};

module.exports = {
    registerUser,
    loginUser
};
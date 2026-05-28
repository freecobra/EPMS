const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt=require("bcryptjs")
//register

router.post("/register", (req, res) => {
    const { username, password } = req.body;
    db.query("SELECT * FROM users WHERE username=?", [username],
        async (err, results) => {
   if (err){
    return res.status(500).json(err);
   }

            if (results.length > 0) {
                return res.status(403).json({ message: "admin already exist" });
            }

            const hashedpassword = await bcrypt.hash(password, 12);
            db.query("INSERT INTO users (username,password) VALUES (?,?)",
                [username,  hashedpassword], (err, results) => {
                    if (err) {
                        return res.status(500).json(err);
                    }
                    res.status(201).json({ message: "admin created successfully" });
                }

            );
        });
});
// Login - simple version without bcrypt
// In routes/auth.js - REPLACE the login route
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });
      if (results.length === 0) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      
      // Compare password with bcrypt
      const isValidPassword = await bcrypt.compare(password, results[0].password);
      
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid username or password" });
      }
      
      req.session.user = { id: results[0].id, username: results[0].username };
      res.json({ message: "Login successful", user: { username: results[0].username } });
    }
  );
});

// Logout
router.post("/logout", (req, res) => {
  req.session.destroy();
  res.json({ message: "Logged out" });
});

// Check session
router.get("/me", (req, res) => {
  if (req.session.user) {
    res.json({ user: req.session.user });
  } else {
    res.status(401).json({ message: "Not logged in" });
  }
});

module.exports = router;
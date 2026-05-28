const express = require("express");
const router = express.Router();
const db = require("../db");
const requireAuth = require("../middleware/auth");

// Add department
router.post("/add", requireAuth, (req, res) => {
  const { departmentCode, departmentName, grossSalary } = req.body;

  db.query(
    "INSERT INTO Department (departmentCode, departmentName, grossSalary) VALUES (?, ?, ?)",
    [departmentCode, departmentName, grossSalary],
    (err, result) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json({ message: "Department added successfully" });
    }
  );
});

// Get all departments
router.get("/all", requireAuth, (req, res) => {
  db.query("SELECT * FROM Department", (err, results) => {
    if (err) return res.json({ message: err.sqlMessage });
    res.json(results);
  });
});

module.exports = router;

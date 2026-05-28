const express = require("express");
const router = express.Router();
const db = require("../db");
const requireAuth = require("../middleware/auth");

// Add employee
router.post("/add", requireAuth, (req, res) => {
  const { firstName, lastName, position, address, telephone, gender, hiredDate, departmentCode } = req.body;

  db.query(
    "INSERT INTO Employee (firstName, lastName, position, address, telephone, gender, hiredDate, departmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [firstName, lastName, position, address, telephone, gender, hiredDate, departmentCode],
    (err, result) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json({ message: "Employee added successfully" });
    }
  );
});

// Get all employees
router.get("/all", requireAuth, (req, res) => {
  db.query(
    `SELECT e.*, d.departmentName FROM Employee e 
     LEFT JOIN Department d ON e.departmentCode = d.departmentCode`,
    (err, results) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json(results);
    }
  );
});

module.exports = router;

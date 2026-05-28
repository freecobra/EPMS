const express = require("express");
const router = express.Router();
const db = require("../db");
const requireAuth = require("../middleware/auth");

// Add salary
router.post("/add", requireAuth, (req, res) => {
  const { employeeNumber, grossSalary, totalDeduction, month } = req.body;
  const netSalary = parseFloat(grossSalary) - parseFloat(totalDeduction);

  db.query(
    "INSERT INTO Salary (employeeNumber, grossSalary, totalDeduction, netSalary, month) VALUES (?, ?, ?, ?, ?)",
    [employeeNumber, grossSalary, totalDeduction, netSalary, month],
    (err, result) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json({ message: "Salary recorded successfully" });
    }
  );
});

// Get all salaries
router.get("/all", requireAuth, (req, res) => {
  db.query(
    `SELECT s.*, e.firstName, e.lastName, e.position, d.departmentName
     FROM Salary s
     JOIN Employee e ON s.employeeNumber = e.employeeNumber
     JOIN Department d ON e.departmentCode = d.departmentCode
     ORDER BY s.month DESC`,
    (err, results) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json(results);
    }
  );
});

// Get single salary
router.get("/:id", requireAuth, (req, res) => {
  db.query(
    "SELECT * FROM Salary WHERE salaryId = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json(results[0]);
    }
  );
});

// Update salary
router.put("/update/:id", requireAuth, (req, res) => {
  const { grossSalary, totalDeduction, month } = req.body;
  const netSalary = parseFloat(grossSalary) - parseFloat(totalDeduction);

  db.query(
    "UPDATE Salary SET grossSalary=?, totalDeduction=?, netSalary=?, month=? WHERE salaryId=?",
    [grossSalary, totalDeduction, netSalary, month, req.params.id],
    (err) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json({ message: "Salary updated successfully" });
    }
  );
});

// Delete salary
router.delete("/delete/:id", requireAuth, (req, res) => {
  db.query(
    "DELETE FROM Salary WHERE salaryId = ?",
    [req.params.id],
    (err) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json({ message: "Salary deleted successfully" });
    }
  );
});

module.exports = router;

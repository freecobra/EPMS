const express = require("express");
const router = express.Router();
const db = require("../db");
const requireAuth = require("../middleware/auth");

// Monthly payroll report
router.get("/payroll/:month", requireAuth, (req, res) => {
  db.query(
    `SELECT e.firstName, e.lastName, e.position, d.departmentName,
            s.grossSalary, s.totalDeduction, s.netSalary, s.month
     FROM Salary s
     JOIN Employee e ON s.employeeNumber = e.employeeNumber
     JOIN Department d ON e.departmentCode = d.departmentCode
     WHERE s.month = ?
     ORDER BY d.departmentName, e.lastName`,
    [req.params.month],
    (err, results) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json(results);
    }
  );
});

// All months available
router.get("/months", requireAuth, (req, res) => {
  db.query(
    "SELECT DISTINCT month FROM Salary ORDER BY month DESC",
    (err, results) => {
      if (err) return res.json({ message: err.sqlMessage });
      res.json(results);
    }
  );
});

module.exports = router;

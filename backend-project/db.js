const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",       // change to your MySQL password
  database: "EPMS",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.sqlMessage || err.message);
    return;
  }
  console.log("Connected to EPMS database");
});

module.exports = db;

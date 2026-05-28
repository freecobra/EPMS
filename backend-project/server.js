const express = require("express");
const cors = require("cors");
const session = require("express-session");

const authRoutes = require("./routes/auth");
const employeeRoutes = require("./routes/employee");
const departmentRoutes = require("./routes/department");
const salaryRoutes = require("./routes/salary");
const reportRoutes = require("./routes/report");

const app = express();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(session({
  secret: "epms_secret_smartpark_2025",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 8 },
}));

app.use("/api/auth", authRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/department", departmentRoutes);
app.use("/api/salary", salaryRoutes);
app.use("/api/report", reportRoutes);


const PORT =7000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
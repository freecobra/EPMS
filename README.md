# SmartPark — Employee Payroll Management System (EPMS)
**Rubavu District, Western Province, Rwanda**

---

## Project Structure
```
EPMS/
├── backend-project/
│   ├── server.js
│   ├── db.js
│   ├── database.sql        ← Run this first in MySQL
│   ├── routes/
│   │   ├── auth.js
│   │   ├── employee.js
│   │   ├── department.js
│   │   ├── salary.js
│   │   └── report.js
│   └── middleware/
│       └── auth.js
└── frontend-project/
    └── src/
        ├── App.js
        ├── index.js
        ├── index.css
        ├── context/AuthContext.js
        ├── components/Layout.js
        └── pages/
            ├── Login.js
            ├── Employee.js
            ├── Department.js
            ├── Salary.js
            └── Reports.js
```

---

## Setup Instructions

### Step 1 — Database
1. Open MySQL Workbench or phpMyAdmin
2. Run the file: `backend-project/database.sql`
3. This creates the EPMS database with all tables and default departments

### Step 2 — Backend
```bash
cd backend-project
npm install
```
- Open `db.js` and set your MySQL password if needed
```bash
npm run dev       # starts on http://localhost:5000
```

### Step 3 — Create Admin Account
After backend starts, use Postman or browser to POST:
```
POST http://localhost:5000/api/auth/register
Body (JSON): { "username": "admin", "password": "your_password" }
```

### Step 4 — Frontend
```bash
cd frontend-project
npm install
npm start         # starts on http://localhost:3000
```

---

## Features
| Feature | Details |
|---------|---------|
| Login | Session-based authentication |
| Employee | Add & view employees |
| Department | Add & view departments |
| Salary | Full CRUD (Add, Edit, Delete, View) |
| Reports | Monthly payroll report with print |

## Default Departments (pre-loaded)
| Code | Name | Gross Salary |
|------|------|-------------|
| CW | Carwash | 300,000 RWF |
| ST | Stock | 200,000 RWF |
| MC | Mechanic | 450,000 RWF |
| ADMS | Administration Staff | 600,000 RWF |

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Auth**: express-session + bcryptjs

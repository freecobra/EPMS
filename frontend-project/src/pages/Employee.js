import { useState, useEffect } from "react";
import axios from "axios";

const initialForm = {
  firstName: "", lastName: "", position: "", address: "",
  telephone: "", gender: "", hiredDate: "", departmentCode: ""
};

export default function Employee() {
  const [form, setForm] = useState(initialForm);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [msg, setMsg] = useState({ text: "", type: "" });

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = () => {
    axios.get("/employee/all")
      .then(res => {
        console.log("Employees fetched:", res.data); // Debug: See what's coming from backend
        setEmployees(res.data);
      })
      .catch(console.error);
  };

  const fetchDepartments = () => {
    axios.get("/department/all")
      .then(res => {
        console.log("Departments fetched:", res.data); // Debug: See what's coming from backend
        setDepartments(res.data);
      })
      .catch(console.error);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("/employee/add", form)
      .then(res => {
        setMsg({ text: res.data.message, type: "success" });
        setForm(initialForm);
        fetchEmployees();
        setTimeout(() => setMsg({ text: "", type: "" }), 3000);
      })
      .catch(err => setMsg({ text: err.response?.data?.message || "Error", type: "error" }));
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-slate-800 mb-6">👤 Employee Management</h2>

      {/* Form */}
      <div className="card mb-6">
        <h3 className="font-semibold text-slate-700 mb-4">Add New Employee</h3>
        {msg.text && (
          <div className={`text-sm rounded-lg px-4 py-2 mb-4 ${msg.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
            {msg.text}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="label">First Name</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} className="input-field" placeholder="First name" required />
            </div>
            <div>
              <label className="label">Last Name</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} className="input-field" placeholder="Last name" required />
            </div>
            <div>
              <label className="label">Position</label>
              <input name="position" value={form.position} onChange={handleChange} className="input-field" placeholder="Job position" />
            </div>
            <div>
              <label className="label">Address</label>
              <input name="address" value={form.address} onChange={handleChange} className="input-field" placeholder="Address" />
            </div>
            <div>
              <label className="label">Telephone</label>
              <input name="telephone" value={form.telephone} onChange={handleChange} className="input-field" placeholder="Phone number" />
            </div>
            <div>
              <label className="label">Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} className="input-field">
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div>
              <label className="label">Hired Date</label>
              <input type="date" name="hiredDate" value={form.hiredDate} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="label">Department</label>
              <select name="departmentCode" value={form.departmentCode} onChange={handleChange} className="input-field" required>
                <option value="">Select department</option>
                {departments.map(d => (
                  <option key={d.departmentCode} value={d.departmentCode}>{d.departmentName}</option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary mt-5">+ Add Employee</button>
        </form>
      </div>

      {/* Table */}
      <div className="card">
        <h3 className="font-semibold text-slate-700 mb-4">All Employees ({employees.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["#", "First Name", "Last Name", "Position", "Address", "Telephone", "Gender", "Hired Date", "Department"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-8 text-slate-400">No employees yet</td></tr>
              ) : (
                employees.map((e, i) => (
                  <tr key={e.employeeNumber} className="border-b border-slate-50 hover:bg-slate-50 transition">
                    <td className="px-3 py-3 text-slate-400 font-mono text-xs">{i + 1}</td>
                    <td className="px-3 py-3 font-medium text-slate-800">{e.firstName}</td>
                    <td className="px-3 py-3 text-slate-600">{e.lastName}</td>
                    <td className="px-3 py-3 text-slate-600">{e.position}</td>
                    <td className="px-3 py-3 text-slate-600">{e.address}</td>
                    <td className="px-3 py-3 text-slate-600">{e.telephone}</td>
                    <td className="px-3 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${e.gender === "Male" ? "bg-blue-50 text-blue-600" : "bg-pink-50 text-pink-600"}`}>
                        {e.gender}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-slate-600">{e.hiredDate ? new Date(e.hiredDate).toLocaleDateString() : '-'}</td>
                    <td className="px-3 py-3">
                      <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full text-xs font-medium">{e.departmentName}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
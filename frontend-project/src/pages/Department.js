// pages/Department.js
import { useState, useEffect } from "react";
import axios from "axios";

const initialForm = { departmentCode: "", departmentName: "", grossSalary: "" };

export default function Department() {
  const [form, setForm] = useState(initialForm);
  const [departments, setDepartments] = useState([]);
  const [msg, setMsg] = useState({ text: "", type: "" });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = () => {
    axios.get("/department/all")
      .then(res => setDepartments(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("/department/add", form)
      .then(res => {
        setMsg({ text: res.data.message, type: "success" });
        setForm(initialForm);
        fetchDepartments();
        setTimeout(() => setMsg({ text: "", type: "" }), 3000);
      })
      .catch(err => {
        setMsg({ text: err.response?.data?.message || "Error adding department", type: "error" });
      });
  };

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-slate-800 mb-6">🏢 Department Management</h2>

      {/* Add Department Form */}
      <div className="card mb-6">
        <h3 className="font-semibold text-slate-700 mb-4">Add New Department</h3>
        {msg.text && (
          <div className={`text-sm rounded-lg px-4 py-2 mb-4 ${msg.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
            {msg.text}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">Department Code</label>
              <input 
                name="departmentCode" 
                value={form.departmentCode} 
                onChange={handleChange} 
                className="input-field" 
                placeholder="e.g., IT, HR, FIN"
                required 
              />
            </div>
            <div>
              <label className="label">Department Name</label>
              <input 
                name="departmentName" 
                value={form.departmentName} 
                onChange={handleChange} 
                className="input-field" 
                placeholder="e.g., Information Technology"
                required 
              />
            </div>
            <div>
              <label className="label">Gross Salary (RWF)</label>
              <input 
                type="number" 
                name="grossSalary" 
                value={form.grossSalary} 
                onChange={handleChange} 
                className="input-field" 
                placeholder="e.g., 500000"
                required 
              />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-5">+ Add Department</button>
        </form>
      </div>

      {/* Departments List */}
      <div className="card">
        <h3 className="font-semibold text-slate-700 mb-4">All Departments ({departments.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Code</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Department Name</th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Gross Salary (RWF)</th>
              </tr>
            </thead>
            <tbody>
              {departments.length === 0 ? (
                <tr><td colSpan={3} className="text-center py-8 text-slate-400">No departments yet</td></tr>
              ) : (
                departments.map((d, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition">
                    <td className="px-3 py-3 font-mono text-xs text-indigo-600 font-semibold">{d.departmentCode}</td>
                    <td className="px-3 py-3 font-medium text-slate-800">{d.departmentName}</td>
                    <td className="px-3 py-3 text-slate-600">{Number(d.grossSalary).toLocaleString()} RWF</td>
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
import { useState, useEffect } from "react";
import axios from "axios";

const initialForm = { employeeNumber: "", grossSalary: "", totalDeduction: "", month: "" };

export default function Salary() {
  const [form, setForm] = useState(initialForm);
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: "", type: "" });

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = () => {
    axios.get("/salary/all")
      .then(res => {
        console.log("Salaries fetched:", res.data);
        setSalaries(res.data);
      })
      .catch(console.error);
  };

  const fetchEmployees = () => {
    axios.get("/employee/all")
      .then(res => {
        console.log("Employees fetched:", res.data);
        setEmployees(res.data);
      })
      .catch(console.error);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({
      ...prevForm,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!form.employeeNumber || !form.grossSalary || !form.totalDeduction || !form.month) {
      setMsg({ text: "Please fill all fields", type: "error" });
      setTimeout(() => setMsg({ text: "", type: "" }), 3000);
      return;
    }

    const req = editId
      ? axios.put(`/salary/update/${editId}`, form)
      : axios.post("/salary/add", form);

    req.then(res => {
        setMsg({ text: res.data.message, type: "success" });
        setForm(initialForm);
        setEditId(null);
        fetchSalaries();
        setTimeout(() => setMsg({ text: "", type: "" }), 3000);
      })
      .catch(err => {
        console.error("Error:", err);
        setMsg({ text: err.response?.data?.message || "Error", type: "error" });
      });
  };

  const handleEdit = (s) => {
    setEditId(s.salaryId);
    setForm({
      employeeNumber: s.employeeNumber,
      grossSalary: s.grossSalary,
      totalDeduction: s.totalDeduction,
      month: s.month,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this salary record?")) return;
    axios.delete(`/salary/delete/${id}`)
      .then(res => {
        setMsg({ text: res.data.message, type: "success" });
        fetchSalaries();
        setTimeout(() => setMsg({ text: "", type: "" }), 3000);
      })
      .catch(err => setMsg({ text: err.response?.data?.message || "Error", type: "error" }));
  };

  const netPreview = form.grossSalary && form.totalDeduction
    ? (parseFloat(form.grossSalary) - parseFloat(form.totalDeduction)).toLocaleString()
    : "--";

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-slate-800 mb-6">💰 Salary Management</h2>

      <div className="card mb-6">
        <h3 className="font-semibold text-slate-700 mb-4">{editId ? "✏️ Edit Salary Record" : "Add Salary Record"}</h3>
        {msg.text && (
          <div className={`text-sm rounded-lg px-4 py-2 mb-4 ${msg.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
            {msg.text}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="label">Employee</label>
              <select 
                name="employeeNumber" 
                value={form.employeeNumber} 
                onChange={handleChange} 
                className="input-field" 
                required
              >
                <option value="">Select employee</option>
                {employees.length === 0 ? (
                  <option value="" disabled>No employees found. Please add employees first.</option>
                ) : (
                  employees.map(e => (
                    <option key={e.employeeNumber} value={e.employeeNumber}>
                      {e.firstName} {e.lastName}
                    </option>
                  ))
                )}
              </select>
            </div>
            
            <div>
              <label className="label">Gross Salary (RWF)</label>
              <input 
                type="number" 
                name="grossSalary" 
                value={form.grossSalary}
                onChange={handleChange} 
                className="input-field" 
                placeholder="e.g. 300000" 
                required 
              />
            </div>
            
            <div>
              <label className="label">Total Deduction (RWF)</label>
              <input 
                type="number" 
                name="totalDeduction" 
                value={form.totalDeduction} 
                onChange={handleChange} 
                className="input-field" 
                placeholder="e.g. 20000" 
                required 
              />
            </div>
            
            <div>
              <label className="label">Month</label>
              <input 
                type="month" 
                name="month" 
                value={form.month} 
                onChange={handleChange} 
                className="input-field" 
                required 
              />
            </div>
          </div>

          {form.grossSalary && form.totalDeduction && (
            <div className="mt-4 bg-indigo-50 border border-indigo-100 rounded-lg px-4 py-3 inline-flex items-center gap-2">
              <span className="text-indigo-600 text-sm font-medium">Net Salary Preview:</span>
              <span className="text-indigo-800 font-bold">{netPreview} RWF</span>
            </div>
          )}

          <div className="flex gap-3 mt-5">
            <button type="submit" className="btn-primary">
              {editId ? "Update Record" : "+ Add Salary"}
            </button>
            {editId && (
              <button 
                type="button" 
                onClick={() => { setEditId(null); setForm(initialForm); }} 
                className="px-5 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm hover:bg-slate-50 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h3 className="font-semibold text-slate-700 mb-4">All Salary Records ({salaries.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["Employee", "Department", "Gross Salary", "Deduction", "Net Salary", "Month", "Actions"].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {salaries.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8 text-slate-400">No salary records yet</td></tr>
              ) : (
                salaries.map(s => (
                  <tr key={s.salaryId} className="border-b border-slate-50 hover:bg-slate-50 transition">
                    <td className="px-3 py-3 font-medium text-slate-800">
                      {s.firstName} {s.lastName}
                    </td>
                    <td className="px-3 py-3">
                      <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full text-xs font-medium">
                        {s.departmentName}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {Number(s.grossSalary).toLocaleString()}
                    </td>
                    <td className="px-3 py-3 text-red-500">
                      -{Number(s.totalDeduction).toLocaleString()}
                    </td>
                    <td className="px-3 py-3 font-bold text-green-600">
                      {Number(s.netSalary).toLocaleString()}
                    </td>
                    <td className="px-3 py-3 text-slate-600">{s.month}</td>
                    <td className="px-3 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(s)} className="btn-warning">Edit</button>
                        <button onClick={() => handleDelete(s.salaryId)} className="btn-danger">Delete</button>
                      </div>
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
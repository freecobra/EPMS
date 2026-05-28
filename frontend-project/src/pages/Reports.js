import { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function Reports() {
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);
  const printRef = useRef();

  useEffect(() => {
    axios.get("/report/months").then(res => setMonths(res.data)).catch(console.error);
  }, []);

  const fetchReport = () => {
    if (!selectedMonth) return;
    setLoading(true);
    axios.get(`/report/payroll/${selectedMonth}`)
      .then(res => setReport(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const handlePrint = () => window.print();

  const totalGross = report.reduce((s, r) => s + Number(r.grossSalary), 0);
  const totalDeduction = report.reduce((s, r) => s + Number(r.totalDeduction), 0);
  const totalNet = report.reduce((s, r) => s + Number(r.netSalary), 0);

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-slate-800 mb-6">📊 Monthly Payroll Report</h2>

      <div className="card mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="label">Select Month</label>
            <select
              value={selectedMonth}
              onChange={e => setSelectedMonth(e.target.value)}
              className="input-field w-56"
            >
              <option value="">-- Select a month --</option>
              {months.map(m => (
                <option key={m.month} value={m.month}>{m.month}</option>
              ))}
            </select>
          </div>
          <button onClick={fetchReport} disabled={!selectedMonth} className="btn-primary disabled:opacity-50">
            Generate Report
          </button>
          {report.length > 0 && (
            <button onClick={handlePrint} className="px-5 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm hover:bg-slate-50 transition">
              🖨️ Print
            </button>
          )}
        </div>
      </div>

      {loading && <div className="text-center py-8 text-indigo-600">Generating report...</div>}

      {!loading && report.length > 0 && (
        <div className="card" ref={printRef} id="printable">
          {/* Report Header */}
          <div className="text-center mb-6 pb-4 border-b border-slate-100">
            <h1 className="font-display text-2xl font-bold text-indigo-900">SmartPark — EPMS</h1>
            <p className="text-slate-500 text-sm mt-1">Rubavu District, Western Province, Rwanda</p>
            <h2 className="text-lg font-semibold text-slate-700 mt-3">Monthly Payroll Report</h2>
            <p className="text-indigo-600 font-medium">Period: {selectedMonth}</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-50 rounded-xl p-4 text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-1">Total Employees</p>
              <p className="text-2xl font-bold text-slate-800">{report.length}</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4 text-center">
              <p className="text-xs text-red-500 uppercase tracking-wide font-medium mb-1">Total Deductions</p>
              <p className="text-2xl font-bold text-red-600">{totalDeduction.toLocaleString()} RWF</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-xs text-green-600 uppercase tracking-wide font-medium mb-1">Total Net Salary</p>
              <p className="text-2xl font-bold text-green-700">{totalNet.toLocaleString()} RWF</p>
            </div>
          </div>

          {/* Report Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-indigo-600 text-white">
                  {["#", "First Name", "Last Name", "Position", "Department", "Gross Salary", "Deduction", "Net Salary"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {report.map((r, i) => (
                  <tr key={i} className={`border-b border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
                    <td className="px-4 py-3 text-slate-400 font-mono text-xs">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-slate-800">{r.firstName}</td>
                    <td className="px-4 py-3 text-slate-700">{r.lastName}</td>
                    <td className="px-4 py-3 text-slate-600">{r.position}</td>
                    <td className="px-4 py-3">
                      <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full text-xs font-medium">{r.departmentName}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{Number(r.grossSalary).toLocaleString()}</td>
                    <td className="px-4 py-3 text-red-500">-{Number(r.totalDeduction).toLocaleString()}</td>
                    <td className="px-4 py-3 font-bold text-green-600">{Number(r.netSalary).toLocaleString()}</td>
                  </tr>
                ))}
                {/* Totals row */}
                <tr className="bg-indigo-900 text-white font-bold">
                  <td colSpan={5} className="px-4 py-3 text-right text-sm uppercase tracking-wide">TOTALS</td>
                  <td className="px-4 py-3">{totalGross.toLocaleString()}</td>
                  <td className="px-4 py-3">{totalDeduction.toLocaleString()}</td>
                  <td className="px-4 py-3">{totalNet.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-400 text-center mt-6">
            Generated on {new Date().toLocaleDateString("en-RW", { dateStyle: "full" })} — SmartPark EPMS
          </p>
        </div>
      )}

      {!loading && report.length === 0 && selectedMonth && (
        <div className="card text-center py-10 text-slate-400">
          No salary records found for {selectedMonth}
        </div>
      )}
    </div>
  );
}

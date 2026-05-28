// components/Layout.js
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navItems = [
    { path: "/employee", name: "Employees", icon: "👤" },
    { path: "/department", name: "Departments", icon: "🏢" },
    { path: "/salary", name: "Salary", icon: "💰" },
    { path: "/reports", name: "Reports", icon: "📊" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white shadow-xl">
        <div className="p-6">
          <h1 className="font-display text-2xl font-bold">SmartPark</h1>
          <p className="text-indigo-300 text-xs mt-1">EPMS</p>
        </div>
        
        <nav className="mt-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-6 py-3 text-indigo-100 hover:bg-indigo-700 transition-colors"
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="mb-4 text-sm">
            <p className="text-indigo-300">Logged in as</p>
            <p className="font-semibold">{user?.username}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-200 py-2 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <Outlet />
      </div>
    </div>
  );
}
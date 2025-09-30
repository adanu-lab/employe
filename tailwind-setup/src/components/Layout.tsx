import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.jpg";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col">
        {/* Logo */}
        <div className="flex items-center justify-center h-20 border-b border-blue-700">
        <img src={Logo} alt="EEP Logo" className="h-12 w-auto object-contain" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <Link
            to="/dashboard"
            className="block px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            to="/evaluation"
            className="block px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Evaluation
          </Link>
          <Link
            to="/reports"
            className="block px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Reports
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-y-auto">{children}</main>
    </div>
  );
}

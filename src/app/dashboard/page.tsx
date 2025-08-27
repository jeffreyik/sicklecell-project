"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  Menu,
  X,
  BarChart,
  Settings,
  Activity,
  Moon,
  Sun,
  LayoutDashboard,
} from "lucide-react";

interface Prediction {
  input: string;
  result: string;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [predictions] = useState<Prediction[]>([
    { input: "Blood sample 1", result: "Likely Sickle Cell" },
    { input: "Blood sample 2", result: "Normal" },
  ]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? "dark" : ""}`}>
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-900 shadow-md px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <button
            className="md:hidden text-gray-700 dark:text-gray-300"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
            Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-800" />
            )}
          </button>
          {session && (
            <span className="text-sm text-gray-600 dark:text-gray-300">
              {session.user?.email}
            </span>
          )}
        </div>
      </nav>

      {/* Sidebar */}
      {sidebarOpen && (
        <motion.div
          initial={{ x: -250 }}
          animate={{ x: 0 }}
          exit={{ x: -250 }}
          className="fixed inset-0 z-40 flex md:hidden"
        >
          <div className="relative flex-1 flex flex-col bg-white dark:bg-gray-900 shadow-lg p-4 w-64">
            <button
              className="absolute top-4 right-4 text-gray-700 dark:text-gray-300"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
            <SidebarLinks />
          </div>
          <div
            className="flex-shrink-0 w-full bg-black bg-opacity-30"
            onClick={() => setSidebarOpen(false)}
          />
        </motion.div>
      )}

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col bg-white dark:bg-gray-900 shadow-lg w-64 p-4">
          <SidebarLinks />
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-gray-50 dark:bg-gray-800 p-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Predictions Overview
          </h2>

          {/* Chart Placeholder */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-4 mb-6">
            <h3 className="text-md font-bold text-gray-700 dark:text-gray-200 mb-2">
              Chart Analytics
            </h3>
            <div className="h-48 flex items-center justify-center text-gray-400 dark:text-gray-500">
              (Insert Chart Here)
            </div>
          </div>

          {/* Predictions Table */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-4">
            <h3 className="text-md font-bold text-gray-700 dark:text-gray-200 mb-2">
              Recent Predictions
            </h3>
            <table className="w-full text-sm">
              <thead className="text-left bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                <tr>
                  <th className="p-2">Input</th>
                  <th className="p-2">Result</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((p, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-200 dark:border-gray-700"
                  >
                    <td className="p-2 text-gray-800 dark:text-gray-200">
                      {p.input}
                    </td>
                    <td className="p-2 text-gray-600 dark:text-gray-400">
                      {p.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 shadow-inner p-4 text-center text-gray-600 dark:text-gray-400 text-sm">
        © 2025 Sickle Cell Prediction App
      </footer>
    </div>
  );
}

function SidebarLinks() {
  return (
    <ul className="flex flex-col gap-3 mt-6 text-gray-700 dark:text-gray-200">
      <li>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 hover:text-blue-500"
        >
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </Link>
      </li>
      <li>
        <Link
          href="/predictions"
          className="flex items-center gap-2 hover:text-blue-500"
        >
          <BarChart className="w-5 h-5" />
          Predictions
        </Link>
      </li>
      <li>
        <Link
          href="/settings"
          className="flex items-center gap-2 hover:text-blue-500"
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>
      </li>
      <li>
        <Link
          href="/activity"
          className="flex items-center gap-2 hover:text-blue-500"
        >
          <Activity className="w-5 h-5" />
          Activity
        </Link>
      </li>
    </ul>
  );
}



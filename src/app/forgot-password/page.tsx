"use client";

import Layout from "@/components/layout";
import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reset link sent to:", email);
    // TODO: Connect with backend API for password reset
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-green-50 to-yellow-50 p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center text-green-700 mb-2">
            Forgot Password
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Enter your email address below, and we’ll send you instructions to reset your password.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
            >
              Send Reset Link
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center text-sm text-gray-600">
            Remembered your password?{" "}
            <Link href="/login" className="text-green-600 hover:text-green-700 font-medium">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

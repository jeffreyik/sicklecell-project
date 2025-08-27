"use client";

import { useState } from "react";
import Layout from "@/components/layout";
import { supabase } from "@/lib/supabaseClient";
import { Mail, Lock, User } from "lucide-react";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }, // save extra field
          emailRedirectTo: `${window.location.origin}/login`, // after verification
        },
      });

      if (error) {
        setError(error.message);
      } else {
        setSuccess("Check your email for the confirmation link.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-[85vh] px-6 bg-gradient-to-br from-red-50 via-white to-red-100">
        <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md border border-red-100">
          <h1 className="text-4xl font-extrabold text-center text-red-600 mb-2">
            Join Us
          </h1>
          <p className="text-center text-gray-500 mb-8">
            Create your account and start using{" "}
            <span className="font-semibold text-gray-700">SickleCell Chatbot</span>
          </p>

          <form className="space-y-5" onSubmit={handleSignup}>
            {/* Full Name */}
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white p-3 rounded-lg hover:bg-red-700 transition font-semibold shadow-md disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          {/* Error / Success Messages */}
          {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
          {success && <p className="text-green-600 text-sm mt-4">{success}</p>}

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-3 text-gray-500 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {/* Google OAuth Button */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => supabase.auth.signInWithOAuth({ provider: "google" })}
              className="flex-1 border border-gray-300 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition shadow-sm"
            >
              <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
              <span className="text-gray-700 text-sm font-medium">
                Continue with Google
              </span>
            </button>
          </div>

          {/* Footer Link */}
          <p className="text-center text-gray-600 mt-6 text-sm">
            Already have an account?{" "}
            <a href="/login" className="text-red-600 font-semibold hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </Layout>
  );
}










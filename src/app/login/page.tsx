"use client";

import Layout from "@/components/layout";
import { Lock, Mail } from "lucide-react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <Layout>
      <div className="flex justify-center items-center min-h-[80vh] px-6 bg-gray-50">
        <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md border border-gray-100">
          {/* Title */}
          <h1 className="text-4xl font-extrabold text-center text-red-600 mb-2">Welcome Back</h1>
          <p className="text-center text-gray-500 mb-6">Login to continue to your account</p>

          {/* Form */}
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  placeholder="you@example.com" 
                  className="w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input 
                  type="password" 
                  placeholder="Enter your password" 
                  className="w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Forgot password */}
            <div className="text-right">
              <a href="/forgot-password" className="text-sm text-red-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            {/* Login button */}
            <button 
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-all shadow-md hover:shadow-lg"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-200" />
            <span className="px-3 text-gray-400 text-sm">or</span>
            <hr className="flex-grow border-gray-200" />
          </div>

          {/* Social login (Google) */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/" })} // <-- This triggers Google OAuth
              className="w-full border py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition"
            >
              <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
              Continue with Google
            </button>
          </div>

          {/* Footer text */}
          <p className="text-center text-gray-600 mt-6">
            Don’t have an account?{" "}
            <a href="/signup" className="text-red-600 font-semibold hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </Layout>
  );
}

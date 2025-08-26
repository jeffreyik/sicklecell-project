"use client";

import Layout from "@/components/layout";
// import { supabase } from "@/lib/supabaseClient";
import { Mail, Lock, User } from "lucide-react";
// import { signIn } from "next-auth/react";

export default function SignupPage() {

  // const createAccount = (e: any) => {
  //   e.preventDefault()
  //   console.log("create account")
  //   supabase.auth.signUp({
  //     email: "jeff@gmail.com",
  //     password: "1234567",
  //   })
  // }

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-[85vh] px-6 bg-gradient-to-br from-red-50 via-white to-red-100">
        <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md border border-red-100">
          
          {/* Title */}
          <h1 className="text-4xl font-extrabold text-center text-red-600 mb-2">
            Join Us
          </h1>
          <p className="text-center text-gray-500 mb-8">
            Create your account and start using{" "}
            <span className="font-semibold text-gray-700">SickleCell Chatbot</span>
          </p>

          {/* Form */}
          <form className="space-y-5">
            {/* Full Name */}
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 pl-10 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-red-600 text-white p-3 rounded-lg hover:bg-red-700 transition font-semibold shadow-md"
            >
              Sign Up
            </button>
          </form>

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
              // onClick={() => signIn("google", { callbackUrl: "/" })}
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





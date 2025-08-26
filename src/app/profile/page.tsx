"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const [email, setEmail] = useState("user@example.com");
  const [name, setName] = useState("John Doe");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 p-6 max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-blue-700">Profile & Settings</h1>

        <div className="space-y-4">
          <Input
            type="text"
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Update Profile</Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

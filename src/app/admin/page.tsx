"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminConsolePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 p-6 max-w-5xl mx-auto">
        <Card className="shadow-lg rounded-2xl border bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-blue-700">Admin / Clinician Console</CardTitle>
          </CardHeader>
          <CardContent>
            <p>👨‍⚕️ Here you can manage users, view analytics, and moderate predictions.</p>
            {/* Add user management and metrics tables/charts here */}
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

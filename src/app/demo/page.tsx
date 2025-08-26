"use client";

import SickleCellChatbot from "@/components/sicklecellchatbot";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DemoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-start bg-gray-50 p-6 pt-10">
        <SickleCellChatbot />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

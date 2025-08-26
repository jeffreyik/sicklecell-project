"use client"

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HomePage() {  

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-r from-red-100 via-white to-red-200">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-red-700 leading-tight">
          AI-powered Assistant for Sickle Cell Education & Risk Awareness
        </h1>
        <p className="text-gray-700 max-w-2xl mb-8 text-lg">
          Learn about sickle cell, assess potential risks, and interact with our intelligent chatbot for guidance and education.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="/signup"
            className="px-8 py-3 bg-red-600 text-white rounded-lg shadow-lg hover:bg-red-700 hover:scale-105 transition-transform"
          >
            Get Started
          </a>
          <a
            href="/demo"
            className="px-8 py-3 bg-white text-red-600 border border-red-600 rounded-lg shadow hover:bg-red-50 hover:scale-105 transition-transform"
          >
            Try Demo Chatbot
          </a>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl w-full">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-semibold text-red-600 mb-2">
              <span role="img" aria-hidden="true">🤖</span> Chatbot
            </h3>
            <p className="text-gray-700">Interactive Q&A for sickle cell education.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-semibold text-red-600 mb-2">
              <span role="img" aria-hidden="true">📊</span> Risk Analysis
            </h3>
            <p className="text-gray-700">Get awareness on potential risks and inheritance patterns.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-semibold text-red-600 mb-2">
              <span role="img" aria-hidden="true">📚</span> Education
            </h3>
            <p className="text-gray-700">Learn about prevention, symptoms, and care resources.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-semibold text-red-600 mb-2">
              <span role="img" aria-hidden="true">🔒</span> Secure Data
            </h3>
            <p className="text-gray-700">Your privacy is protected with safe data handling.</p>
          </div>
        </div>
      </main>

      {/* Disclaimer Banner */}
      <div className="bg-yellow-100 text-yellow-800 text-center py-4 px-6 text-sm">
        ⚠️ Disclaimer: This chatbot does not provide medical diagnosis. Consult a doctor for clinical confirmation.
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}



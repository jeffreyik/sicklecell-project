"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-white text-gray-700 py-10 mt-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            SickleCell<span className="text-red-600">Chatbot</span>
          </h2>
          <p className="text-sm leading-6 text-gray-600">
            Empowering communities with knowledge and support on Sickle Cell
            through AI-powered guidance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-red-600">Home</Link></li>
            <li><Link href="/about" className="hover:text-red-600">About</Link></li>
            <li><Link href="/resources" className="hover:text-red-600">Resources</Link></li>
            <li><Link href="/contact" className="hover:text-red-600">Contact</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-red-600">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-red-600">Terms of Service</Link></li>
            <li><Link href="/disclaimer" className="hover:text-red-600">Disclaimer</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl text-gray-600">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600"><FaFacebook /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600"><FaTwitter /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600"><FaLinkedin /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600"><FaGithub /></a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200 mt-10 pt-6 text-center text-sm text-gray-600">
        <p>© {year ?? ""} SickleCellChatbot. All rights reserved.</p>
      </div>
    </footer>
  );
}



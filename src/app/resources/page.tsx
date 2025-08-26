import Layout from "@/components/layout";
import { BookOpen, Users, Stethoscope, FileDown } from "lucide-react";

export default function ResourcesPage() {
  return (
    <Layout>
      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 text-center mb-6">
          Resources
        </h1>
        <p className="text-center text-gray-700 max-w-2xl mx-auto mb-12 text-lg">
          Explore our collection of educational content, support networks, and 
          medical resources designed to empower and guide individuals and 
          families affected by sickle cell.
        </p>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Educational Articles */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform">
            <div className="flex items-center justify-center bg-red-100 w-16 h-16 rounded-full mb-6 mx-auto">
              <BookOpen className="text-red-600 w-8 h-8" />
            </div>
            <h2 className="text-xl font-semibold mb-3 text-center text-red-600">
              Educational Articles
            </h2>
            <p className="text-gray-600 text-center">
              Stay informed with medical insights, research updates, and 
              practical guides about sickle cell care and wellness.
            </p>
          </div>

          {/* Support Groups */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform">
            <div className="flex items-center justify-center bg-red-100 w-16 h-16 rounded-full mb-6 mx-auto">
              <Users className="text-red-600 w-8 h-8" />
            </div>
            <h2 className="text-xl font-semibold mb-3 text-center text-red-600">
              Support Groups
            </h2>
            <p className="text-gray-600 text-center">
              Connect with communities, share experiences, and find encouragement 
              from others navigating similar journeys.
            </p>
          </div>

          {/* Medical Assistance */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform">
            <div className="flex items-center justify-center bg-red-100 w-16 h-16 rounded-full mb-6 mx-auto">
              <Stethoscope className="text-red-600 w-8 h-8" />
            </div>
            <h2 className="text-xl font-semibold mb-3 text-center text-red-600">
              Medical Assistance
            </h2>
            <p className="text-gray-600 text-center">
              Access healthcare facilities and professionals who specialize in 
              sickle cell treatment and patient support.
            </p>
          </div>
        </div>

        {/* Downloadable Resources Section */}
        <div className="bg-red-50 rounded-2xl p-10 shadow-inner">
          <h2 className="text-2xl font-bold text-red-600 mb-6 text-center">
            Downloadable Resources
          </h2>
          <p className="text-center text-gray-700 mb-8 max-w-2xl mx-auto">
            Access helpful guides, toolkits, and printable resources to support 
            your journey. These files are free to download and share.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* Example Download 1 */}
            <a
              href="/downloads/sickle-cell-guide.pdf"
              target="_blank"
              className="flex items-center justify-between bg-white px-6 py-4 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition transform"
              download
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  Sickle Cell Care Guide
                </h3>
                <p className="text-sm text-gray-500">PDF, 2.3 MB</p>
              </div>
              <FileDown className="text-red-600 w-6 h-6" />
            </a>

            {/* Example Download 2 */}
            <a
              href="/downloads/nutrition-tips.pdf"
              target="_blank"
              className="flex items-center justify-between bg-white px-6 py-4 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition transform"
              download
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  Nutrition & Wellness Tips
                </h3>
                <p className="text-sm text-gray-500">PDF, 1.8 MB</p>
              </div>
              <FileDown className="text-red-600 w-6 h-6" />
            </a>

            {/* Example Download 3 */}
            <a
              href="/downloads/support-toolkit.pdf"
              target="_blank"
              className="flex items-center justify-between bg-white px-6 py-4 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition transform"
              download
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  Family Support Toolkit
                </h3>
                <p className="text-sm text-gray-500">PDF, 3.1 MB</p>
              </div>
              <FileDown className="text-red-600 w-6 h-6" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

import Layout from "@/components/layout";

export default function AboutPage() {
  return (
    <Layout>
      <section className="bg-gradient-to-br from-red-50 via-white to-red-100 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          {/* Page Title */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 mb-6">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-12 max-w-3xl mx-auto">
            Welcome to <span className="font-semibold">SickleCellChatbot</span> – a platform dedicated to providing guidance, resources, and support 
            for individuals and families affected by Sickle Cell. Our mission is to empower communities through accessible healthcare information 
            and AI-driven assistance.
          </p>

          {/* Mission, Vision, Values Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <h2 className="text-2xl font-semibold mb-4 text-red-600">Our Mission</h2>
              <p className="text-gray-600">
                To create awareness and provide trusted support for sickle cell warriors worldwide.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <h2 className="text-2xl font-semibold mb-4 text-red-600">Our Vision</h2>
              <p className="text-gray-600">
                To become the go-to digital companion for families and patients affected by sickle cell.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <h2 className="text-2xl font-semibold mb-4 text-red-600">Our Values</h2>
              <p className="text-gray-600">
                Compassion, accessibility, innovation, and empowerment.
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16">
            <p className="text-gray-700 text-lg md:text-xl mb-6">
              Ready to learn more and interact with our AI-powered assistant?
            </p>
            <a
              href="/signup"
              className="inline-block px-8 py-4 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700 hover:scale-105 transition transform font-semibold"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}


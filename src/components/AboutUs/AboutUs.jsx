import React from 'react';

export const AboutUs = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg pt-20">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-[#9333EA] text-white rounded-lg hover:bg-[#7E22CE] transition-colors"
        >
          ← Back
        </button>

        <div className="bg-white dark:bg-[#1F2937] rounded-lg shadow-lg p-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1F2937] dark:text-white mb-6">
            About WTP Design
          </h1>

          <div className="space-y-6 text-[#6B7280] dark:text-[#D1D5DB]">
            <section>
              <h2 className="text-2xl font-semibold text-[#1F2937] dark:text-white mb-3">
                Our Mission
              </h2>
              <p className="leading-relaxed">
                WTP Design is a comprehensive Water Treatment Plant design calculator and documentation tool. 
                We provide engineers and designers with accurate calculations and reference materials for water treatment system design. 
                Our mission is to simplify the complex process of water treatment plant design and make it accessible to professionals worldwide.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1F2937] dark:text-white mb-3">
                What We Offer
              </h2>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>Comprehensive WTP design calculations</li>
                <li>Real-time computation of sump capacities, diameters, and specifications</li>
                <li>Multiple calculation sections covering all aspects of water treatment</li>
                <li>Dark and light theme support for comfortable usage</li>
                <li>Professional documentation and reference materials</li>
                <li>User-friendly interface for engineers and designers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1F2937] dark:text-white mb-3">
                Why Choose Us
              </h2>
              <p className="leading-relaxed">
                With years of expertise in water treatment systems, we've developed a tool that combines 
                accuracy, ease of use, and comprehensive functionality. Whether you're designing a small 
                treatment facility or a large-scale plant, our calculator provides the precision and 
                documentation you need.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#1F2937] dark:text-white mb-3">
                Our Team
              </h2>
              <p className="leading-relaxed">
                Our team consists of experienced water treatment engineers, software developers, and 
                design specialists dedicated to providing the best tools for the industry.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

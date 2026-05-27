import React, { useState } from 'react';

export const ContactUs = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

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
          <h1 className="text-4xl md:text-5xl font-bold text-[#1F2937] dark:text-white mb-2">
            Contact Us
          </h1>
          <p className="text-[#6B7280] dark:text-[#D1D5DB] mb-8">
            Have questions? We'd love to hear from you. Get in touch with our team.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-[#F9FAFB] dark:bg-[#111827] p-6 rounded-lg border border-[#E5E7EB] dark:border-[#374151]">
                <h3 className="font-semibold text-[#1F2937] dark:text-white mb-2 text-lg">
                  📧 Linkedin
                </h3>
                <p className="text-[#6B7280] dark:text-[#D1D5DB] text-sm mb-2">
                  For technical inquiries and support:
                </p>
                <a href="https://www.linkedin.com/in/anumegha-shukla-032338409" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                  linkedin.com/in/anumegha-shukla-032338409
                </a>
              </div>

              <div className="bg-[#F9FAFB] dark:bg-[#111827] p-6 rounded-lg border border-[#E5E7EB] dark:border-[#374151]">
                <h3 className="font-semibold text-[#1F2937] dark:text-white mb-2 text-lg">
                  📞 Phone Support
                </h3>
                <p className="text-[#6B7280] dark:text-[#D1D5DB] text-sm mb-2">
                  Monday - Friday, 9AM - 5PM IST
                </p>
                <a href="tel:+15551234567" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold">
                  +91 85270-66131
                </a>
              </div>

              <div className="bg-[#F9FAFB] dark:bg-[#111827] p-6 rounded-lg border border-[#E5E7EB] dark:border-[#374151]">
                <h3 className="font-semibold text-[#1F2937] dark:text-white mb-2 text-lg">
                  📍 Address
                </h3>
                <p className="text-[#6B7280] dark:text-[#D1D5DB] text-sm">
                  Water Treatment Solutions<br />
                  Engineering Department<br />
                  Rewa
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] dark:text-white mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#374151] rounded-lg bg-white dark:bg-[#111827] text-[#1F2937] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#9333EA]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] dark:text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#374151] rounded-lg bg-white dark:bg-[#111827] text-[#1F2937] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#9333EA]"
                    placeholder="Your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] dark:text-white mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#374151] rounded-lg bg-white dark:bg-[#111827] text-[#1F2937] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#9333EA]"
                    placeholder="Subject"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] dark:text-white mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-2 border border-[#E5E7EB] dark:border-[#374151] rounded-lg bg-white dark:bg-[#111827] text-[#1F2937] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#9333EA]"
                    placeholder="Your message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-[#9333EA] text-white font-semibold rounded-lg hover:bg-[#7E22CE] transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-[#6B7280] dark:text-[#D1D5DB]">
              <strong>Response Time:</strong> We typically respond to inquiries within 24-48 business hours. 
              For urgent matters, please call our phone support line during business hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

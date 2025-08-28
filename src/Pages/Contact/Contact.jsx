// --- START OF FILE Contact.jsx ---
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="lg:container px-4 py-10">
      <h1 className="text-5xl font-inter font-bold text-[#272343] text-center mb-8">
        Get in Touch
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12">
        Have questions, feedback, or need assistance? We're here to help! Reach out to us through any of the methods below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
          <Mail size={48} className="text-[#029fae] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#272343] mb-2">Email Us</h3>
          <p className="text-gray-600">Our team will respond to your inquiry within 24-48 hours.</p>
          <a href="mailto:support@royalcomfort.com" className="text-[#029fae] hover:underline mt-3 block">
            support@royalcomfort.com
          </a>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
          <Phone size={48} className="text-[#029fae] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#272343] mb-2">Call Us</h3>
          <p className="text-gray-600">Speak directly with our customer service representatives.</p>
          <a href="tel:+18085550111" className="text-[#029fae] hover:underline mt-3 block">
            (808) 555-0111
          </a>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
          <MapPin size={48} className="text-[#029fae] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#272343] mb-2">Our Location</h3>
          <p className="text-gray-600">Visit our showroom or send us mail.</p>
          <p className="text-[#029fae] mt-3 block">
            123 Royal Street, Comfort City, RC 98765
          </p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
        <h2 className="text-3xl font-inter font-bold text-[#272343] mb-6 text-center">
          Send Us a Message
        </h2>
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-[#029fae] focus:border-[#029fae]"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-[#029fae] focus:border-[#029fae]"
              placeholder="john.doe@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-[#029fae] focus:border-[#029fae]"
              placeholder="Inquiry about an order..."
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-[#029fae] focus:border-[#029fae]"
              placeholder="Please describe your message here..."
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-[#029fae] hover:bg-[#028b9c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#029fae] transition-colors duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
// --- END OF FILE Contact.jsx ---
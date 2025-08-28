// --- START OF FILE About.jsx ---
import React from 'react';
import { Truck, Award, Smile } from 'lucide-react';

const About = () => {
  return (
    <div className="lg:container px-4 py-10">
      <h1 className="text-5xl font-inter font-bold text-[#272343] text-center mb-8">
        About Royal Comfort
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12">
        At Royal Comfort, we believe your home should be a sanctuary of style and comfort. We are dedicated to providing high-quality, beautifully designed furniture that elevates every living space.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
          <Truck size={48} className="text-[#029fae] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#272343] mb-2">Fast & Free Shipping</h3>
          <p className="text-gray-600">Enjoy complimentary shipping on all orders over $50, delivered swiftly to your doorstep.</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
          <Award size={48} className="text-[#029fae] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#272343] mb-2">Quality Assurance</h3>
          <p className="text-gray-600">We hand-pick and test every piece to ensure it meets our rigorous standards of quality and durability.</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-md text-center">
          <Smile size={48} className="text-[#029fae] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#272343] mb-2">Customer Satisfaction</h3>
          <p className="text-gray-600">Your happiness is our priority. Our support team is always ready to assist you.</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-inter font-bold text-[#272343] mb-6 text-center">
          Our Story
        </h2>
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          <div className="lg:w-1/2">
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded in 20XX, Royal Comfort began with a simple vision: to make luxurious and comfortable furniture accessible to everyone. We noticed a gap in the market for stylish, high-quality pieces that didn't break the bank, and decided to fill it. Starting as a small workshop, our passion for design and craftsmanship quickly resonated with customers.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Over the years, we've grown, but our core values remain the same. We believe in sustainable sourcing, ethical manufacturing, and providing exceptional customer service. Every product at Royal Comfort is a testament to our commitment to excellence, designed not just to furnish a house, but to build a home.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We invite you to explore our collections and find the perfect pieces that reflect your unique style and bring royal comfort into your daily life.
            </p>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            {/*  image here */}
            <img
              src="/sofa.jpeg"
              alt="Our Story"
              className="rounded-lg shadow-md max-w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
// --- END OF FILE About.jsx ---
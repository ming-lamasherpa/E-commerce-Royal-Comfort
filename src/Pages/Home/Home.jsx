// --- START OF FILE Home.jsx ---
import React from 'react';
import Banner from '../../components/Banner/Banner';
import { MoveRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  // Dummy product data for Top Sales
  const topSalesProducts = [
    {
      id: 1,
      name: "Luxury Armchair",
      image: "/chair-office.jpeg", // Replace with actual image paths
      originalPrice: 299.99,
      discountedPrice: 199.99,
      discount: "33% OFF",
      category: "chair",
    },
    {
      id: 2,
      name: "Modern Sofa Set",
      image: "/sofa.jpeg", // Replace with actual image paths
      originalPrice: 799.99,
      discountedPrice: 599.99,
      discount: "25% OFF",
      category: "sofa",
    },
    {
      id: 3,
      name: "Elegant Coffee Table",
      image: "/coffe-table.jpeg", // Replace with actual image paths
      originalPrice: 149.99,
      discountedPrice: 99.99,
      discount: "33% OFF",
      category: "table",
    },
    {
      id: 4,
      name: "Comfortable King Bed",
      image: "/table.jpeg", // Replace with actual bed image path
      originalPrice: 1200.00,
      discountedPrice: 900.00,
      discount: "25% OFF",
      category: "bed",
    },
  ];

  return (
    <div>
      <Banner />

      {/* Top Sales/Discount Section */}
      <section className="py-16 bg-white">
        <div className="lg:container px-4">
          <h2 className="text-4xl font-inter font-bold text-[#272343] text-center mb-10 capitalize">
            Top Sales & Discounts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {topSalesProducts.map((product) => (
              <div
                key={product.id}
                className="bg-gray-50 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative w-full h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-[#029fae] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {product.discount}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-inter font-semibold text-[#272343] mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-3 capitalize">{product.category}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-[#029fae]">
                        ${product.discountedPrice.toFixed(2)}
                      </span>
                      <span className="text-base text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    </div>
                    <button className="mt-4 w-full flex items-center justify-center gap-2 h-10 bg-[#029fae] rounded-lg capitalize text-white hover:bg-[#028b9c] transition-colors duration-300">
                      View Product <MoveRight size={18} />
                    </button>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add more sections here as your home page grows */}
    </div>
  );
};

export default Home;
// --- END OF FILE Home.jsx ---
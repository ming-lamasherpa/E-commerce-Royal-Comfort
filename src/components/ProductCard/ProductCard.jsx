// ---  src/components/ProductCard/ProductCard.jsx ---
import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col justify-between">
      <Link to={`/product/${product.id}`} className="block relative h-48 sm:h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md cursor-pointer hover:bg-gray-100 transition-colors duration-200">
          <Heart size={20} className="text-gray-500 hover:text-red-500" />
        </div>
      </Link>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-inter font-semibold text-[#272343] mb-1">
            <Link to={`/product/${product.id}`} className="hover:text-[#029fae] transition-colors duration-200">
              {product.name}
            </Link>
          </h3>
          <p className="text-sm text-[#636270] mb-2">{product.category}</p>
          <div className="flex items-center mb-3">
            {Array.from({ length: 5 }, (_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-2 text-sm text-gray-500">({product.rating})</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          <p className="text-xl font-inter font-bold text-[#029fae]">
            ${product.price.toFixed(2)}
          </p>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#029fae] text-white rounded-md hover:bg-[#028b9c] transition-colors duration-300">
            <ShoppingCart size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

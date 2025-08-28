// --- START OF FILE Product.jsx ---
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Heart, Minus, Plus } from "lucide-react";

// Dummy product data (same as in Shop.jsx, but can be replaced with API call)
const productsData = [
  { id: 1, name: "Luxury Armchair", category: "chair", price: 299.99, image: "/chair-office.jpeg", description: "An incredibly comfortable and stylish armchair." },
  { id: 2, name: "Modern Sofa Set", category: "sofa", price: 799.99, image: "/sofa.jpeg", description: "A sleek and spacious sofa set for your living room." },
  { id: 3, name: "Elegant Coffee Table", category: "table", price: 149.99, image: "/coffe-table.jpeg", description: "A minimalist coffee table perfect for any decor." },
  { id: 4, name: "Comfortable King Bed", category: "bed", price: 1200.00, image: "/table.jpeg", description: "Experience ultimate comfort with this king-size bed." }, // Using table image as placeholder
  { id: 5, name: "Desk Lamp", category: "lamp", price: 59.99, image: "/lamp.jpeg", description: "A functional and stylish lamp for your workspace." },
  { id: 6, name: "Dining Chair Set", category: "chair", price: 349.99, image: "/chair-office.jpeg", description: "Set of four dining chairs for your modern dining room." },
  { id: 7, name: "Sectional Sofa", category: "sofa", price: 1500.00, image: "/sofa.jpeg", description: "Large sectional sofa for family gatherings." },
  { id: 8, name: "Side Table", category: "table", price: 89.99, image: "/coffe-table.jpeg", description: "Compact side table for your living room." },
  { id: 9, name: "Queen Size Bed", category: "bed", price: 950.00, image: "/table.jpeg", description: "Comfortable queen bed with sturdy frame." },
  { id: 10, name: "Floor Lamp", category: "lamp", price: 79.99, image: "/lamp.jpeg", description: "Tall floor lamp to brighten any corner." },
];


const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // In a real app, you'd fetch this from an API
    const foundProduct = productsData.find((p) => p.id === parseInt(id));
    setProduct(foundProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="lg:container px-4 py-10 text-center text-xl text-gray-600">
        Product not found.
      </div>
    );
  }

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of ${product.name} to cart.`);
    // Implement actual add to cart logic here (e.g., dispatch to a Redux store, update context)
    alert(`${quantity} of ${product.name} added to cart!`);
  };

  const handleAddToWishlist = () => {
    console.log(`Added ${product.name} to wishlist.`);
    // Implement actual add to wishlist logic here
    alert(`${product.name} added to wishlist!`);
  };

  return (
    <div className="lg:container px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="product_image_gallery bg-gray-50 rounded-lg p-6 flex items-center justify-center shadow-sm">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[500px] w-full object-contain rounded-lg"
          />
        </div>

        {/* Product Details */}
        <div className="product_details">
          <h1 className="text-4xl font-inter font-bold text-[#272343] mb-3">{product.name}</h1>
          <Link to={`/shop/${product.category}`} className="text-[#029fae] text-lg capitalize hover:underline mb-4 block">
            {product.category}
          </Link>
          <p className="text-gray-700 text-3xl font-bold mb-5">${product.price.toFixed(2)}</p>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          {/* Additional Product Info */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-[#272343] mb-3">Product Specifications:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              {product.material && <li><strong>Material:</strong> {product.material}</li>}
              {product.dimensions && <li><strong>Dimensions:</strong> {product.dimensions}</li>}
              {/* Add more details as needed */}
            </ul>
          </div>


          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-lg font-medium text-[#272343]">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => handleQuantityChange("decrease")}
                className="p-3 hover:bg-gray-100 rounded-l-lg transition-colors duration-200"
              >
                <Minus size={20} />
              </button>
              <span className="px-5 text-lg font-semibold text-[#272343]">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange("increase")}
                className="p-3 hover:bg-gray-100 rounded-r-lg transition-colors duration-200"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 h-14 bg-[#029fae] rounded-lg capitalize text-white text-lg font-medium hover:bg-[#028b9c] transition-colors duration-300"
            >
              <ShoppingCart size={22} /> Add to Cart
            </button>
            <button
              onClick={handleAddToWishlist}
              className="flex-1 flex items-center justify-center gap-2 h-14 bg-white border-2 border-[#029fae] rounded-lg capitalize text-[#029fae] text-lg font-medium hover:bg-[#eaf8f9] transition-colors duration-300"
            >
              <Heart size={22} /> Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
// --- END OF FILE Product.jsx ---
// --- START OF FILE Shop.jsx ---
import React, { useState, useEffect } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { Search, ChevronDown } from "lucide-react";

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

const Shop = () => {
  const { category } = useParams(); // Get category from URL (e.g., /shop/chair)
  const [searchParams, setSearchParams] = useSearchParams(); // For search query in URL
  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [sortOrder, setSortOrder] = useState(""); // State for sorting

  useEffect(() => {
    let currentProducts = productsData;

    // 1. Filter by Category
    if (category) {
      currentProducts = currentProducts.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
    }

    // 2. Filter by Search Term
    if (searchTerm) {
      currentProducts = currentProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 3. Apply Sorting
    if (sortOrder === "price-asc") {
      currentProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      currentProducts.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "name-asc") {
      currentProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === "name-desc") {
      currentProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredProducts(currentProducts);
  }, [category, searchTerm, sortOrder]); // Re-run effect when these dependencies change

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    // Update URL search params
    if (e.target.value) {
      setSearchParams({ query: e.target.value });
    } else {
      setSearchParams({});
    }
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  const allCategories = ["all", ...new Set(productsData.map((p) => p.category))];

  return (
    <div className="lg:container px-4 py-10">
      <h1 className="text-4xl font-inter font-bold text-[#272343] mb-8 text-center capitalize">
        {category ? `${category} Collection` : "Our Shop"}
      </h1>

      <div className="flex flex-col md:flex-row gap-8 mb-10">
        {/* Sidebar for Categories & Filters */}
        <aside className="w-full md:w-1/4 bg-gray-50 p-6 rounded-lg shadow-sm">
          <h3 className="text-2xl font-semibold text-[#272343] mb-5">Categories</h3>
          <ul className="space-y-3 mb-8">
            {allCategories.map((cat) => (
              <li key={cat}>
                <Link
                  to={cat === "all" ? "/shop" : `/shop/${cat}`}
                  className={`block text-lg capitalize hover:text-[#029fae] transition-colors duration-200 ${
                    (category === cat || (!category && cat === "all"))
                      ? "text-[#029fae] font-semibold"
                      : "text-[#636270]"
                  }`}
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>

          {/* Search Box in Sidebar */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-[#272343] mb-5">Search Products</h3>
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full h-12 bg-white rounded-lg pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-[#029fae] border border-gray-200"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <button
                type="submit"
                className="absolute top-1/2 right-4 -translate-y-1/2 p-1 rounded-full text-[#272343]"
              >
                <Search size="22px" />
              </button>
            </form>
          </div>

          {/* Sorting Dropdown in Sidebar */}
          <div>
            <h3 className="text-2xl font-semibold text-[#272343] mb-5">Sort By</h3>
            <div className="relative">
              <select
                className="block appearance-none w-full bg-white border border-gray-200 text-[#272343] py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-[#029fae] cursor-pointer"
                value={sortOrder}
                onChange={handleSortChange}
              >
                <option value="">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A-Z</option>
                <option value="name-desc">Name: Z-A</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={20} />
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="w-full md:w-3/4">
          {filteredProducts.length === 0 ? (
            <p className="text-center text-xl text-gray-600 mt-10">No products found matching your criteria.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
                >
                  <Link to={`/product/${product.id}`}>
                    <div className="w-full h-64 overflow-hidden bg-gray-100 flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-inter font-semibold text-[#272343] mb-2">{product.name}</h3>
                      <p className="text-sm text-[#029fae] capitalize mb-3">{product.category}</p>
                      <p className="text-2xl font-bold text-[#272343]">
                        ${product.price.toFixed(2)}
                      </p>
                      <button className="mt-4 w-full flex items-center justify-center gap-2 h-10 bg-[#029fae] rounded-lg capitalize text-white hover:bg-[#028b9c] transition-colors duration-300">
                        View Details
                      </button>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
// --- END OF FILE Shop.jsx ---
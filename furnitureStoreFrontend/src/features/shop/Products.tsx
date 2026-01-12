import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../app/models/product';
import Star from '../Star';

const ITEMS_PER_PAGE = 9;

export default function ProductGrid() {
  const [sortBy, setSortBy] = useState('default');
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then((data) => {
      if (!Array.isArray(data)) return;

      const formatted = data.map((item: any) => ({
        id: item._id,                 // Mongo ID
        name: item.name,
        description: item.description,
        pictureUrl: item.image,
        price: item.price,
        salePrice: item.price,
        originalPrice: item.price,
        rating: 4.5,
        onSale: false,
        createdAt: item.createdAt,
      }));

      setProducts(formatted);
    })
    .catch(console.error);
}, []);


  /** Reset page when sorting changes */
  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy]);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return (b.rating ?? 0) - (a.rating ?? 0);
     case 'latest':
  return (
    Date.parse(b.createdAt ?? '') -
    Date.parse(a.createdAt ?? '')
  );

      case 'price-low':
        return (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
      case 'price-high':
        return (b.salePrice ?? b.price) - (a.salePrice ?? a.price);
      default:
        return 0;
    }
  });

  /** Pagination logic */
  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <p className="text-gray-700 text-sm md:text-base">
          Showing {startIndex + 1}–
          {Math.min(startIndex + ITEMS_PER_PAGE, sortedProducts.length)} of{' '}
          {sortedProducts.length} results
        </p>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white text-gray-700"
        >
          <option value="default">Default</option>
          <option value="rating">Sort by average rating</option>
          <option value="latest">Sort by latest</option>
          <option value="price-low">Sort by price: low to high</option>
          <option value="price-high">Sort by price: high to low</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id}>
            <div className="group bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                {product.onSale && (
                  <span className="absolute top-4 left-4 bg-white text-gray-800 text-sm font-medium px-3 py-1 rounded-full shadow-md z-10">
                    Sale!
                  </span>
                )}
                <img
                  src={product.pictureUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <h3 className="text-gray-800 font-medium text-lg mb-2">
                  {product.name}
                </h3>

                <div className="flex items-center mb-3">
                  <Star rating={product.rating as number} />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-gray-400 line-through text-sm">
                    {formatPrice(product.originalPrice as number)}
                  </span>
                  <span className="text-gray-800 font-semibold text-lg">
                    {formatPrice(product.salePrice as number)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-12">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
          className="w-12 h-12 border disabled:opacity-40"
        >
          ←
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-12 h-12 ${
              currentPage === i + 1
                ? 'bg-gray-700 text-white'
                : 'border text-gray-700 hover:bg-gray-100'
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
          className="w-12 h-12 border disabled:opacity-40"
        >
          →
        </button>
      </div>
    </div>
  );
}

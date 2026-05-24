import React, { useEffect, useState } from 'react';
import type { Product } from '../../app/models/product';
import { Link } from 'react-router-dom';
import Star from '../Star';


export default function LatestCollection() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/product.json")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-wide">
            LATEST COLLECTION
          </h2>
          <Link to="/collections">
          <button className="px-6 py-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors font-medium">
            VIEW ALL
          </button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id}>
              <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
                {/* Product Image */}
                <div className="relative aspect-square bg-gray-200">
                  <img
                    src={product.pictureUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.onSale && (
                    <span className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-900 shadow-md">
                      Sale!
                    </span>
                  )}
                </div>
                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-3">
                    <Star rating={product.rating as number}/>
                  </div>
                  {/* Pricing */}
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 line-through text-sm">
                      {product.originalPrice}
                    </span>
                    <span className="text-gray-900 font-bold text-lg">
                      {product.salePrice ?? product.price}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

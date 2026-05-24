import React from 'react';
import { ShoppingCart, ArrowLeft, Package, Truck, Shield } from 'lucide-react';

export default function EmptyCart() {
  const handleContinueShopping = () => {
    // Navigate to home or shop page
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-white py-12 md:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="border-2 border-gray-200 bg-white p-8 md:p-16">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Cart Icon - Classic Style */}
            <div className="mb-8 md:mb-12">
              <div className="relative">
                <ShoppingCart 
                  size={120} 
                  className="text-gray-300 md:w-32 md:h-32" 
                  strokeWidth={1}
                />
                <div className="absolute -top-2 -right-2 w-10 h-10 border-2 border-gray-900 bg-white rounded-full flex items-center justify-center">
                  <span className="text-gray-900 text-lg font-bold">0</span>
                </div>
              </div>
            </div>

            {/* Heading - Elegant Typography */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-4 md:mb-6 tracking-tight">
              Your Shopping Cart is Empty
            </h1>

            {/* Decorative Line */}
            <div className="w-24 h-0.5 bg-gray-900 mb-6 md:mb-8"></div>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-gray-600 mb-10 md:mb-14 max-w-2xl leading-relaxed">
              It appears you haven't selected any items yet. Browse our curated collection of premium furniture and home décor to discover pieces that complement your space.
            </p>

            {/* Action Button - Classic Style */}
            <button
              onClick={handleContinueShopping}
              className="px-10 md:px-12 py-4 md:py-4 bg-gray-900 text-white font-medium tracking-wide hover:bg-gray-800 transition-all duration-300 text-sm md:text-base uppercase letter-spacing mb-12 md:mb-16"
            >
              Explore Our Collection
            </button>

            {/* Features Grid - Classic Layout */}
            <div className="w-full border-t-2 border-gray-200 pt-10 md:pt-14">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
                {/* Feature 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 border-2 border-gray-900 flex items-center justify-center mb-4">
                    <Package size={32} className="text-gray-900" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wider">
                    Quality Products
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    Handcrafted pieces made with premium materials
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 border-2 border-gray-900 flex items-center justify-center mb-4">
                    <Truck size={32} className="text-gray-900" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wider">
                    Free Shipping
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    Complimentary delivery on orders over ₹5,000
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 border-2 border-gray-900 flex items-center justify-center mb-4">
                    <Shield size={32} className="text-gray-900" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wider">
                    Secure Payment
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    Safe and encrypted transaction processing
                  </p>
                </div>
              </div>
            </div>

            {/* Category Links - Classic Style */}
            <div className="mt-12 md:mt-16 pt-10 md:pt-12 border-t border-gray-200 w-full">
              <p className="text-xs md:text-sm text-gray-500 mb-6 uppercase tracking-widest font-medium">
                Browse by Category
              </p>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                <button className="px-6 md:px-8 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-all duration-300 uppercase tracking-wide">
                  Wardrobes
                </button>
                <button className="px-6 md:px-8 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-all duration-300 uppercase tracking-wide">
                  Tables
                </button>
                <button className="px-6 md:px-8 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-all duration-300 uppercase tracking-wide">
                  Beds
                </button>
                <button className="px-6 md:px-8 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-all duration-300 uppercase tracking-wide">
                  Seating
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { Package, Truck } from "lucide-react";

export default function NewsletterSection() {
  return (
    <section className="bg-white py-10 px-4 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* LEFT: Features */}
          <div className="flex flex-col sm:flex-row gap-8">
            
            {/* 60 Days Return */}
            <div className="flex items-start gap-4">
              <Package className="w-10 h-10 text-gray-400 flex-shrink-0" />
              <div>
                <h3 className="text-gray-800 font-semibold text-sm tracking-wide">
                  60 DAYS RETURN
                </h3>
                <p className="text-gray-500 text-sm">
                  Ultrices dolor massa dui curabitur.
                </p>
              </div>
            </div>

            {/* Free Shipping */}
            <div className="flex items-start gap-4">
              <Truck className="w-10 h-10 text-gray-400 flex-shrink-0" />
              <div>
                <h3 className="text-gray-800 font-semibold text-sm tracking-wide">
                  FREE SHIPPING
                </h3>
                <p className="text-gray-500 text-sm">
                  Ultrices dolor massa dui curabitur.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT: Newsletter */}
          <div className="w-full lg:w-auto">
            <h3 className="text-gray-800 font-semibold text-lg mb-3 text-center lg:text-left">
              Newsletter Sign Up
            </h3>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email please"
                className="w-full sm:w-72 px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-gray-700 placeholder-gray-400"
              />
              <button className="px-8 py-3 border-2 border-gray-800 text-gray-800 font-semibold hover:bg-gray-800 hover:text-white transition-colors whitespace-nowrap">
                SUBSCRIBE
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import React from "react";
import hero from "/home/sofa.gif";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

export default function SofaCollections() {
  return (
    <section className="w-full min-h-screen bg-gray-50 flex items-stretch">
      <NavLink to="/products/sofa" className="container cursor-pointer mx-auto px-8 py-16 grid grid-cols-12 gap-8 items-stretch">
        {/* LEFT: image column */}
        <div className="col-span-6 relative flex items-start">
          <div className="w-full bg-white h-full shadow-sm flex flex-col justify-between">
            {/* centered tall image card */}
            <div className="flex-1 flex items-center justify-center py-8">
              <div className="w-64 sm:w-80 md:w-96 lg:w-80 xl:w-96 relative transform -translate-y-8">
                <img
                  src={hero}
                  alt="hero"
                  className="w-full h-auto object-cover rounded-sm shadow-md"
                />
              </div>
            </div>

            {/* bottom left label like "Sofas ->" */}
            <div className="px-8 pb-6">
              <div className="text-2xl font-medium text-gray-800">Sofas</div>
              <div className="mt-2 text-sm text-gray-500 flex items-center">→</div>
            </div>
          </div>
        </div>

        {/* RIGHT: headings & CTA */}
        <div className="col-span-6 flex flex-col justify-between py-8">
          <div>
            <h1 className="text-6xl leading-tight font-extrabold text-gray-900 tracking-tight">
              New
              <br />
              Arrivals
            </h1>
          </div>

          <div className="flex-1 flex items-center justify-start">
            {/* small decorative line to mimic the design */}
            <div className="w-16 h-px bg-gray-400 mr-8" />
          </div>

          <div className="pb-12 flex flex-col items-start">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 leading-snug">Premium</h2>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 leading-snug">Furniture</h2>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6 leading-snug">Collection</h2>
            <Link to="/collections">
            <button className="mt-2 px-6 py-2 border border-gray-400 text-sm font-medium uppercase tracking-wide">
              Shop the collection
            </button>
            </Link>
          </div>
        </div>
      </NavLink>
    </section>
  );
}

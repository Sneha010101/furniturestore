import React from "react";
import bgImage from "/home/bg-fashion.jpg";

export default function SalesBanner() {
  return (
    <section
      className="relative w-full h-[70vh] md:h-[60vh] bg-center bg-cover flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>


      <div className="relative z-10 text-center text-white px-4">
        <p className="tracking-[0.3em] text-sm md:text-base mb-4">SPECIAL OFFER</p>

        <h1 className="text-3xl md:text-6xl font-semibold mb-8">Up to 30% OFF</h1>

        <button className="px-8 py-3 bg-white text-black font-medium uppercase tracking-wide hover:bg-gray-200 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
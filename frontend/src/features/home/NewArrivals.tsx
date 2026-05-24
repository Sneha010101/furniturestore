import React from "react";
import img1 from "/home/bed.gif";
import img2 from "/home/dinningset.gif";
import img3 from "/home/seating.gif";
import img4 from "/home/wardrobe.gif";
import { NavLink } from "react-router-dom";

export default function NewArrivals() {
  const collections = [
    { title: "Beds & Bedroom Sets", img: img1,type:"beds" },
    { title: "Dining Sets", img: img2 ,type:"dining"},
    { title: "Seating", img: img3 ,type:"seating"},
    { title: "Wardrobe", img: img4 ,type:"wardrobe"},
  ];

  return (
    <div className="w-full bg-gray-50">
     
      {/* 2-column collections grid */}
      <section className="container mx-auto px-8 pb-24">
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-12">
          {collections.map((c, i) => (
            <NavLink to={`/products/${c.type}`} key={i} className="flex flex-col cursor-pointer">
              <div className="overflow-hidden rounded-sm shadow-sm">
                <img src={c.img} alt={c.title} className="w-full h-[640px] object-cover" />
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium text-gray-800">{c.title}</h3>
                  <span className="text-sm text-gray-500">→</span>
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </section>
    </div>
  );
}

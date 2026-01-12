import { useEffect, useState } from "react";
import type { Product } from "../../app/models/product";
import Star from "../Star";
import { NavLink } from "react-router-dom";


export default function ProductGrid() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch("/product.json")
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    }, []);
    return (
        <section className="bg-gray-50 p-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {products.map((p) => (
                        <NavLink to={`/product/${p.id}`} key={p.id} className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                            <div className="h-56 md:h-64 lg:h-60 overflow-hidden bg-gray-100">
                                <img src={p.pictureUrl} alt={p.name} className="w-full h-full object-cover" />
                            </div>

                            <div className="p-6">
                                <p className="text-xs tracking-wide text-gray-400 uppercase">{p.productType}</p>
                                <h3 className="mt-3 text-lg font-semibold text-gray-800">{p.name}</h3>

                                {/* Rating */}
                                <div className="mt-3 flex items-center gap-1">
                                    <span className="sr-only">Rating</span>

                                    <Star rating={p.rating as number} />

                                </div>


                                <div className="mt-4 flex items-baseline gap-3">
                                    {p.originalPrice && (
                                        <div className="text-sm line-through text-gray-400">{p.originalPrice}</div>
                                    )}
                                    <div className="text-lg font-semibold text-gray-800">{p.salePrice ?? p.price}</div>
                                </div>

                            </div>
                        </NavLink>
                    ))}
                </div>
            </div>
        </section>
    );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Product } from "../../app/models/product";
import Star from "../Star";

export default function ProductsPage() {
    const { type } = useParams();
    const [sortBy, setSortBy] = useState("default");
    const [products, setProducts] = useState<Product[]>([]);

useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then((data) => {
      if (!Array.isArray(data)) {
        console.error("Backend did not return array", data);
        return;
      }

      const formatted: Product[] = data.map((item: any) => ({
        id: item._id,                 // Mongo → frontend
        name: item.name,
        description: item.description,
        pictureUrl: item.image,
        price: item.price,
        salePrice: item.price,
        originalPrice: item.price,
        rating: 4.5,                  // dummy (UI needs it)
        onSale: false,
        productType: item.category ?? "general",
        createdAt: item.createdAt,
      }));

      setProducts(formatted);
    })
    .catch(console.error);
}, []);


    /* ✅ STEP 1: FILTER */
    const filteredProducts = useMemo(() => {
        if (!type) return products;
        return products.filter(
            p => p.productType.toLowerCase() === type.toLowerCase()
        );
    }, [products, type]);

    /* ✅ STEP 2: SORT */
    const sortedProducts = useMemo(() => {
        return [...filteredProducts].sort((a, b) => {
            switch (sortBy) {
                case "rating":
                    return (b.rating ?? 0) - (a.rating ?? 0);
                case "latest":
                    return Date.parse(b.createdAt) - Date.parse(a.createdAt);
                case "price-low":
                    return (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
                case "price-high":
                    return (b.salePrice ?? b.price) - (a.salePrice ?? a.price);
                default:
                    return 0;
            }
        });
    }, [filteredProducts, sortBy]);

    const formatPrice = (price: number) =>
        `₹${price.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <p className="text-gray-700 text-sm md:text-base">
                    Showing {sortedProducts.length} results
                </p>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-md"
                >
                    <option value="default">Default</option>
                    <option value="rating">Sort by average rating</option>
                    <option value="latest">Sort by latest</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                </select>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map(product => (
                    <Link to={`/product/${product.id}`} key={product.id}>
                        <div className="group bg-white rounded-lg overflow-hidden hover:shadow-lg">
                            <div className="relative aspect-square bg-gray-100">
                                {product.onSale && (
                                    <span className="absolute top-4 left-4 bg-white px-3 py-1 text-sm rounded-full shadow">
                                        Sale!
                                    </span>
                                )}
                                <img
                                    src={product.pictureUrl}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="font-medium text-lg mb-2">
                                    {product.name}
                                </h3>

                                <Star rating={product.rating} />

                                <div className="flex items-center gap-2 mt-3">
                                    <span className="line-through text-sm text-gray-400">
                                        {formatPrice(product.originalPrice)}
                                    </span>
                                    <span className="font-semibold text-lg">
                                        {formatPrice(product.salePrice ?? product.price)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

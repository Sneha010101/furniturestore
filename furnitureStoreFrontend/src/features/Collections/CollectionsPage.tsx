import React, { useEffect, useState } from 'react'
import LatestCollection from '../home/LatestCollection'
import Collections from './Collections'
import type { Product } from '../../app/models/product';

export default function CollectionsPage() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch("/product.json")
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <>
            <LatestCollection />
            <Collections products={products} title="Sofa" type="sofa" />
            <Collections products={products} title="Beds & Bedsrooms Set" type="beds" />
            <Collections products={products} title="Dining Sets" type="dining" />
            <Collections products={products} title="Seating" type="seating" />
            <Collections products={products} title="Wardrobe" type="wardrobe" />
        </>
    )
}

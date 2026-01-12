import HeroSection from "./Hero"
import LatestCollection from "./LatestCollection"
import NewArrivals from "./NewArrivals"
import ProductGrid from "./ProductGrid"
import SalesBanner from "./SalesBanner"
import SofaCollections from "./SofaCollections"

function HomePage() {
  return (
    <>
    <HeroSection/>
    <LatestCollection/>
    <SofaCollections/>
    <NewArrivals/>
    <ProductGrid/>
    <SalesBanner/>
    </>
  )
}

export default HomePage
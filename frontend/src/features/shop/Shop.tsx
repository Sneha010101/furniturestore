import ProductGrid from "./Products"

function Shop() {
  return (
    <>
    <div className="min-h-[60vh] bg-[#f7f7f7] py-8 px-2 md:px-0 flex items-center justify-center">
      <div className="bg-white w-full max-w-7xl rounded-none shadow-none md:shadow p-8 md:p-16 mx-auto">
        <div className="w-full flex flex-col items-center justify-center mb-8">
          <div className="max-w-3xl w-full flex flex-col items-center py-8 px-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-pink-500 text-2xl md:text-3xl animate-bounce">🛒</span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight drop-shadow-sm">Shop Furniture</h1>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-pink-600 font-bold text-lg md:text-xl animate-pulse">Summer Sale</span>
              <span className="font-bold text-gray-900 text-lg md:text-xl">up to 40% OFF</span>
              <span className="hidden md:inline text-gray-600 font-medium ml-2">on all furniture collections</span>
            </div>
            <p className="text-base md:text-lg text-gray-700 font-medium mb-1 text-center">Discover the best deals on premium furniture for your home</p>
            <p className="text-sm text-gray-500 text-center">Browse our curated collection of sofas, beds, dining sets, and more. Enjoy fast delivery and easy returns!</p>
          </div>
        </div>
      </div>
    </div>
    <ProductGrid/>
    </>
  )
}

export default Shop
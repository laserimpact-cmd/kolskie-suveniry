export default function ProductCard({ product }: any) {
  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">

      {/* image */}
      <div className="h-48 bg-gray-100">
        {product.image && (
          <img
            src={product.image}
            className="w-full h-full object-cover"
            alt={product.title}
          />
        )}
      </div>

      {/* content */}
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-lg">
          {product.title}
        </h3>

        <p className="text-gray-600">
          {product.price} ₽
        </p>

        <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
          В корзину
        </button>
      </div>

    </div>
  )
}
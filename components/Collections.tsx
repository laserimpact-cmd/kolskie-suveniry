import { products } from "@/lib/products";
import Link from "next/link";

export default function Collections() {
  return (
    <section className="py-20 px-6 md:px-20">
      <h2 className="mb-12 text-3xl font-bold md:text-5xl">
        Collections
      </h2>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">

        {Object.entries(products).map(([id, product]) => {

          const image = `/products/${product.category}/${product.region}/${product.folder}/1.jpg`;

          return (
            <Link
              key={id}
              href={`/product/${id}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >

              <img
                src={image}
                alt={product.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* NEW badge (если добавишь поле isNew позже) */}
              {"isNew" in product && (product as any).isNew && (
                <div className="absolute left-4 top-4 rounded-full bg-cyan-500 px-3 py-1 text-xs font-bold text-white">
                  NEW
                </div>
              )}

              <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white backdrop-blur-md">
                {product.category}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-semibold">
                  {product.title}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold">
                    {product.price}
                  </span>

                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm opacity-0 transition-all group-hover:opacity-100">
                    View →
                  </span>
                </div>
              </div>

            </Link>
          );
        })}

      </div>
    </section>
  );
}
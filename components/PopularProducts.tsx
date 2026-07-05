import Link from "next/link";

export default function PopularProducts() {
  return (
    <section className="py-24 px-6 md:px-20 bg-black/20">

      <div className="flex items-center justify-between mb-12">

        <div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Popular Products
          </h2>

          <p className="text-white/60 mt-3">
            Handmade souvenirs from the Kola Peninsula
          </p>
        </div>

        <button className="hidden md:block rounded-full border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition">
          View All
        </button>

      </div>

      <div className="grid gap-8 md:grid-cols-3">

        {/* PRODUCT 1 */}
        <Link href="/product/1003-1">
          <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] cursor-pointer">

            <div className="overflow-hidden">
              <img
                src="/products/collections/1003-1.jpg"
                alt="Collection of Minerals"
                className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                Collection of Minerals
              </h3>

              <p className="mt-2 text-white/60">
                Authentic minerals from the Kola Peninsula.
              </p>

              <div className="mt-6 flex items-center justify-between">

                <span className="text-xl font-bold">
                  €24
                </span>

                <span className="rounded-full border border-white/20 px-5 py-2 transition hover:bg-white hover:text-black">
                  View
                </span>

              </div>

            </div>

          </div>
        </Link>

        {/* PRODUCT 2 */}
        <Link href="/product/1005-1">
          <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] cursor-pointer">

            <div className="overflow-hidden">
              <img
                src="/products/collections/1005-1.jpg"
                alt="Raw Minerals"
                className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                Raw Minerals
              </h3>

              <p className="mt-2 text-white/60">
                Natural stones collected in the North.
              </p>

              <div className="mt-6 flex items-center justify-between">

                <span className="text-xl font-bold">
                  €39
                </span>

                <span className="rounded-full border border-white/20 px-5 py-2 transition hover:bg-white hover:text-black">
                  View
                </span>

              </div>

            </div>

          </div>
        </Link>

        {/* PRODUCT 3 */}
        <Link href="/product/1010-1">
          <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] cursor-pointer">

            <div className="overflow-hidden">
              <img
                src="/products/collections/1010-1.jpg"
                alt="Premium Collection"
                className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-semibold">
                Premium Collection
              </h3>

              <p className="mt-2 text-white/60">
                Exclusive souvenirs inspired by the Arctic.
              </p>

              <div className="mt-6 flex items-center justify-between">

                <span className="text-xl font-bold">
                  €59
                </span>

                <span className="rounded-full border border-white/20 px-5 py-2 transition hover:bg-white hover:text-black">
                  View
                </span>

              </div>

            </div>

          </div>
        </Link>

      </div>

    </section>
  );
}
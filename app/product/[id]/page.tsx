import { products } from "@/lib/products";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = products[id as keyof typeof products];

  if (!product) {
    return (
      <main className="min-h-screen bg-black text-white px-6 md:px-20 py-16">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="text-white/60 mt-4">ID: {id}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-20 py-16">

      <a
        href="/"
        className="text-white/60 hover:text-white transition"
      >
        ← Back
      </a>

      <div className="grid md:grid-cols-2 gap-12 mt-10">

        <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div>

          <h1 className="text-5xl font-bold">
            {product.title}
          </h1>

          <p className="text-white/60 mt-6 leading-8 text-lg">
            {product.description}
          </p>

          <div className="mt-8 text-3xl font-bold">
            {product.price}
          </div>

          <div className="mt-10 flex gap-4">

            <button className="px-8 py-4 rounded-full bg-white text-black hover:opacity-80 transition">
              Add to cart
            </button>

            <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black transition">
              Buy now
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}
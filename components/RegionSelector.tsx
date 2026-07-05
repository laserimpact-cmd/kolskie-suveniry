import { regions } from "../app/data/regions";

export default function RegionSelector() {
  return (
    <section className="py-12 px-6">

      <h2 className="text-center text-3xl font-bold mb-8">
        Explore Regions
      </h2>

      <div className="flex flex-wrap justify-center gap-4">

        {regions.map((region) => (

          <button
            key={region.id}
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-md transition hover:bg-white hover:text-black"
          >
            {region.emoji} {region.name}
          </button>

        ))}

      </div>

    </section>
  );
}
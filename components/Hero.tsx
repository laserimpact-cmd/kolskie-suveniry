export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-[url('/hero/hero.png')] bg-cover bg-center scale-110 animate-slowZoom"
        />

        {/* Aurora */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-emerald-400/20 blur-[140px] animate-pulse" />
        </div>
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/85" />

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6">

        <h1 className="text-5xl md:text-7xl font-bold tracking-wide">
          КОЛЬСКИЕ СУВЕНИРЫ
        </h1>

        <p className="mt-6 text-xl text-white/80">
          Возьми Север с собой
        </p>

        <p className="mt-3 text-white/60">
          Хибины • Минералы • Северное сияние
        </p>

        <button className="mt-10 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black">
          Смотреть коллекции
        </button>

      </div>

    </section>
  );
}
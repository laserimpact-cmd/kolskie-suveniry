export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/hero/hero.png')] bg-cover bg-center scale-110 animate-slowZoom" />

        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-emerald-400/20 blur-[140px] animate-pulse" />
        </div>
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/85" />

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6">

        <h1 className="text-6xl md:text-8xl font-black tracking-[0.2em] text-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.9)]">
          КОЛЬСКИЕ СУВЕНИРЫ
        </h1>

        <p className="mt-6 text-xl text-gray-200">
          Возьми Север с собой
        </p>

        <p className="mt-3 text-gray-300">
          Хибины • Минералы • Северное сияние
        </p>

        <div className="mt-12 flex justify-center">
          <button className="group rounded-full border border-cyan-300/30 bg-white/10 px-10 py-4 text-lg text-white backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]">
            Смотреть коллекции
          </button>
        </div>

      </div>

      {/* Scroll Arrow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-white/60"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

    </section>
  );
}
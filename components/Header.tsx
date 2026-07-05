export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/20 px-6 py-5 backdrop-blur-md">

        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="logo"
            className="h-14 w-14 rounded-full object-cover drop-shadow-[0_0_18px_rgba(0,220,255,0.35)] transition duration-500 hover:scale-110"
          />

          <div>
            <h2 className="text-xl font-bold tracking-wider">
              КОЛЬСКИЕ СУВЕНИРЫ
            </h2>
            <p className="text-xs text-white/50">
              Kola Peninsula • Minerals • Souvenirs
            </p>
          </div>
        </div>

        <nav className="hidden md:flex gap-8 text-white/80">
          <a href="#" className="hover:text-white transition">Каталог</a>
          <a href="#" className="hover:text-white transition">О бренде</a>
          <a href="#" className="hover:text-white transition">Контакты</a>
        </nav>

      </div>
    </header>
  );
}
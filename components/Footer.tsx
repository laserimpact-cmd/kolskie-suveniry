export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold">
          КОЛЬСКИЕ СУВЕНИРЫ
        </h2>

        <p className="mt-3 text-white/60">
          Bringing the North to the World
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-10">

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>

            <ul className="space-y-2 text-white/60">
              <li>Collections</li>
              <li>Magnets</li>
              <li>Mugs</li>
              <li>Minerals</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>

            <ul className="space-y-2 text-white/60">
              <li>About</li>
              <li>Wholesale</li>
              <li>Contacts</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow</h3>

            <ul className="space-y-2 text-white/60">
              <li>Instagram</li>
              <li>Telegram</li>
              <li>VK</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Made in Arctic</h3>

            <p className="text-white/60">
              Designed in Murmansk region.
            </p>
          </div>

        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-sm text-white/40">
          © 2026 Kolskie Suveniry. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
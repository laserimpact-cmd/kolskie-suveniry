import Header from "../components/Header";
import Hero from "../components/Hero";
import Collections from "../components/Collections";
import RegionSelector from "../components/RegionSelector";
import PopularProducts from "../components/PopularProducts";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Header />
      <Hero />
      <Collections />

      <PopularProducts />

      <RegionSelector />
    </main>
  );
}
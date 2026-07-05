import Header from "../components/Header";
import Hero from "../components/Hero";
import Collections from "../components/Collections";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Header />
      <Hero />
      <Collections />
    </main>
  );
}
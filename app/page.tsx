import Header from "./components/Header";
import Hero from "./components/Hero";
import PopularProducts from "./components/PopularProducts";
import Collections from "./components/Collections";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <PopularProducts />
      <Collections />
      <Footer />
    </>
  );
}
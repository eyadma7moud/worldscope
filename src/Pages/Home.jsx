import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Hero from "../Components/Hero";
import Wonders from "../Components/Wonders";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const scroll = sessionStorage.getItem("homeScroll");

    if (scroll) {
      window.scrollTo(0, Number(scroll));
      sessionStorage.removeItem("homeScroll");
    }
  }, []);
  return (
    <>
      <Navbar />
      <Hero />
      <Wonders />
      <Footer />
    </>
  );
}

import { useEffect } from "react";
import AOS from "aos";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Products from "./components/Products.jsx";
import Footer from "./components/Footer.jsx";
import "aos/dist/aos.css";
import "animate.css/animate.min.css";

function App() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 70 });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <Footer />
    </MotionConfig>
  );
}

export default App;

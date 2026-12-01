import { ArrowRight, CircleCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return <section id="home" className="hero-bg overflow-hidden">
    <div className="mx-auto grid max-w-7xl items-center md:min-h-[500px] md:grid-cols-2">
      <div className="order-2 px-6 py-12 sm:px-10 md:order-1 md:py-16 lg:px-14">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <h1 className="max-w-lg text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">Brand New<br/>Collection</h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-gray-600">Discover timeless fashion and everyday essentials. Find your perfect style with our latest clothing collection.</p>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium">
            {["Top Brands","High Quality","Free Delivery"].map(item=><span key={item} className="flex items-center gap-2"><CircleCheck size={16}/>{item}</span>)}
          </div>
          <a href="#products" className="accent animate__animated animate__fadeInUp mt-8 inline-flex items-center gap-2 px-7 py-3 text-xs font-bold">EXPLORE SHOP<ArrowRight size={16}/></a>
        </motion.div>
      </div>
      <div className="hero-visual order-1 flex h-[320px] items-center justify-center overflow-hidden md:order-2 md:h-full">
        <motion.img
          src="/images/knitwear.jpeg"
          alt="Modern neutral knitwear fashion collection"
          className="h-full w-full object-cover object-center"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </div>
  </section>;
}

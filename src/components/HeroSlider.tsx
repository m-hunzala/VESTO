import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import heroBg from "@/assets/hero-bg.jpg";

const slides = [
  {
    title: "NEW ARRIVALS",
    subtitle: "Fresh drops. Bold statements.",
    image: heroBg,
    cta: "Shop New",
    link: "/shop",
  },
  {
    title: "SIGNATURE COLLECTION",
    subtitle: "Premium pieces. Limited stock.",
    products: products.filter((p) => p.category === "signature").slice(0, 3),
    cta: "Explore Collection",
    link: "/shop",
  },
  {
    title: "LIMITED OFFERS",
    subtitle: "Up to 15% off. Don't miss out.",
    products: products.filter((p) => p.onSale).slice(0, 3),
    cta: "View Offers",
    link: "/offers",
  },
];

export const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      className="relative h-[90vh] flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {slides[current].image ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[current].image})` }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-background to-charcoal-light" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 text-center px-4 container mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 className="text-primary-foreground mb-6">
              {slides[current].title}
            </motion.h1>
            <motion.p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto font-medium">
              {slides[current].subtitle}
            </motion.p>

            {slides[current].products && (
              <div className="flex gap-4 justify-center mb-8 flex-wrap">
                {slides[current].products?.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="w-24 h-24 md:w-32 md:h-32 bg-background/20 backdrop-blur-sm border border-primary-foreground/20 hover:border-accent transition-all hover:scale-105"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                ))}
              </div>
            )}

            <Link to={slides[current].link}>
              <Button variant="accent" size="lg" className="gap-2">
                {slides[current].cta}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-primary-foreground hover:bg-primary-foreground/20"
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-primary-foreground hover:bg-primary-foreground/20"
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === current
                ? "bg-accent w-8"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

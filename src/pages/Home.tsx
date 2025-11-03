import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { HeroSlider } from "@/components/HeroSlider";
import { products } from "@/data/products";
import tshirt1 from "@/assets/tshirt-1.jpg";
import hoodie1 from "@/assets/hoodie-1.jpg";
import jacket1 from "@/assets/jacket-1.jpg";
import sweatshirt1 from "@/assets/sweatshirt-1.jpg";
import cap1 from "@/assets/cap-1.jpg";

const Home = () => {
  const featuredProducts = products.filter((p) => p.featured);

  const categories = [
    {
      name: "T-Shirts",
      image: tshirt1,
      productType: "tshirt",
      count: products.filter((p) => p.productType === "tshirt").length,
    },
    {
      name: "Hoodies",
      image: hoodie1,
      productType: "hoodie",
      count: products.filter((p) => p.productType === "hoodie").length,
    },
    {
      name: "Sweatshirts",
      image: sweatshirt1,
      productType: "sweatshirt",
      count: products.filter((p) => p.productType === "sweatshirt").length,
    },
    {
      name: "Jackets",
      image: jacket1,
      productType: "jacket",
      count: products.filter((p) => p.productType === "jacket").length,
    },
    {
      name: "Caps",
      image: cap1,
      productType: "cap",
      count: products.filter((p) => p.productType === "cap").length,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Shop By Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our full range of premium streetwear. Every piece crafted
            with quality and style.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.productType}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <CategoryCard {...category} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Collection */}
      <section className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Featured Collection</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our signature pieces. Crafted with premium materials and bold designs
            that make a statement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/shop">
            <Button variant="outline" size="lg">
              View All Products
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Brand Values */}
      <section className="bg-muted py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h3 className="mb-4">QUALITY</h3>
              <p className="text-muted-foreground">
                Premium heavyweight cotton. Built to last. Every piece crafted
                with care.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <h3 className="mb-4">DESIGN</h3>
              <p className="text-muted-foreground">
                Bold and minimal. Statement pieces that speak without words.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <h3 className="mb-4">CULTURE</h3>
              <p className="text-muted-foreground">
                Born from the streets. Made for those who lead, not follow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

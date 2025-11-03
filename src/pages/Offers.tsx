import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { Tag } from "lucide-react";

const Offers = () => {
  const saleProducts = products.filter((p) => p.onSale);
  const newProducts = products.filter((p) => p.isNew);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 mb-6">
            <Tag className="h-5 w-5" />
            <span className="font-bold uppercase text-sm">Limited Time</span>
          </div>
          <h1 className="mb-4">Special Offers</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't miss out on these exclusive deals. Limited stock available.
          </p>
        </motion.div>

        {/* On Sale Section */}
        {saleProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
              <span className="bg-accent text-accent-foreground px-3 py-1 text-sm">
                SALE
              </span>
              On Sale Now
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {saleProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* New Arrivals Section */}
        {newProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
              <span className="bg-foreground text-background px-3 py-1 text-sm">
                NEW
              </span>
              New Arrivals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {newProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {saleProducts.length === 0 && newProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-lg">
              No special offers at the moment. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Offers;

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  name: string;
  image: string;
  productType: string;
  count: number;
}

export const CategoryCard = ({
  name,
  image,
  productType,
  count,
}: CategoryCardProps) => {
  return (
    <Link to={`/shop?type=${productType}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="group relative overflow-hidden bg-muted aspect-square cursor-pointer"
      >
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-primary-foreground font-black text-2xl mb-1">
            {name}
          </h3>
          <p className="text-primary-foreground/70 text-sm font-medium">
            {count} {count === 1 ? "item" : "items"}
          </p>
        </div>
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase">
          Shop Now
        </div>
      </motion.div>
    </Link>
  );
};

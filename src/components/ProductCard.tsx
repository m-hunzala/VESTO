import { motion } from "framer-motion";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Eye, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useVoiceNarration } from "@/hooks/useVoiceNarration";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  const { speak, stop, isSpeaking } = useVoiceNarration();

  const handleVoiceNarration = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking) {
      stop();
    } else {
      const narration = `${product.name}. ${product.description}. Price: $${product.price}. Available in sizes: ${product.sizes.join(", ")}.`;
      speak(narration);
    }
  };

  const finalPrice = product.onSale && product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative overflow-hidden bg-muted aspect-square mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Quick View Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-primary/80 flex items-center justify-center"
        >
          <Button variant="accent" size="lg" className="gap-2">
            <Eye className="h-5 w-5" />
            Quick View
          </Button>
        </motion.div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-foreground text-background px-3 py-1 text-xs font-bold uppercase">
              New
            </span>
          )}
          {product.onSale && product.discount && (
            <span className="bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase">
              -{product.discount}%
            </span>
          )}
          {product.featured && !product.isNew && !product.onSale && (
            <span className="bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase">
              Featured
            </span>
          )}
        </div>

        {/* Voice Narration Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleVoiceNarration}
          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm hover:bg-background"
        >
          <Volume2 className={`h-4 w-4 ${isSpeaking ? "text-accent animate-pulse" : ""}`} />
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg tracking-tight">{product.name}</h3>
          <span className="text-sm text-muted-foreground uppercase">
            {product.category}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {product.onSale && product.discount ? (
            <>
              <p className="text-2xl font-black text-accent">
                ${finalPrice.toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground line-through">
                ${product.price}
              </p>
            </>
          ) : (
            <p className="text-2xl font-black">${product.price}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

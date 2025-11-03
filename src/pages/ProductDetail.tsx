import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { ArrowLeft, Check, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { useVoiceNarration } from "@/hooks/useVoiceNarration";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { speak, stop, isSpeaking } = useVoiceNarration();
  const product = products.find((p) => p.id === Number(id));
  const [selectedSize, setSelectedSize] = useState("");

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">Product not found</h2>
          <Button onClick={() => navigate("/shop")}>Back to Shop</Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product, selectedSize);
    toast.success("Added to cart");
  };

  const handleVoiceNarration = () => {
    if (isSpeaking) {
      stop();
    } else {
      const narration = `${product.name}. ${product.description}. Price: $${product.price}. Available in sizes: ${product.sizes.join(", ")}. Available colors: ${product.colors.join(", ")}.`;
      speak(narration);
    }
  };

  const finalPrice = product.onSale && product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-8 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-square bg-muted overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isNew && (
                <span className="bg-foreground text-background px-3 py-1 text-xs font-bold uppercase">
                  New
                </span>
              )}
              {product.onSale && product.discount && (
                <span className="bg-accent text-accent-foreground px-3 py-1 text-xs font-bold uppercase">
                  -{product.discount}% OFF
                </span>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm uppercase text-muted-foreground">
                  {product.category}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleVoiceNarration}
                  className="gap-2"
                >
                  <Volume2 className={`h-5 w-5 ${isSpeaking ? "text-accent animate-pulse" : ""}`} />
                </Button>
              </div>
              <h1 className="mb-4">{product.name}</h1>
              <div className="flex items-center gap-3 mb-4">
                {product.onSale && product.discount ? (
                  <>
                    <p className="text-4xl font-black text-accent">
                      ${finalPrice.toFixed(2)}
                    </p>
                    <p className="text-2xl text-muted-foreground line-through">
                      ${product.price}
                    </p>
                  </>
                ) : (
                  <p className="text-4xl font-black">${product.price}</p>
                )}
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Colors */}
            <div>
              <label className="block text-sm font-bold uppercase mb-4">
                Available Colors
              </label>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    className="px-3 py-1 bg-muted text-sm font-medium"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-bold uppercase mb-4">
                Select Size
              </label>
              <div className="grid grid-cols-5 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-14 flex items-center justify-center border-2 font-bold transition-all ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                variant="accent"
                size="lg"
                className="w-full gap-2"
                onClick={handleAddToCart}
              >
                <Check className="h-5 w-5" />
                Add to Cart
              </Button>
              <Link to="/checkout" className="block">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={handleAddToCart}
                >
                  Buy Now
                </Button>
              </Link>
            </div>

            {/* Product Details */}
            <div className="border-t border-border pt-8 space-y-4">
              <div>
                <h3 className="text-sm font-bold uppercase mb-2">Details</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• 100% Premium Heavyweight Cotton</li>
                  <li>• Oversized Fit</li>
                  <li>• Pre-shrunk for Perfect Fit</li>
                  <li>• Reinforced Stitching</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase mb-2">Care</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Machine wash cold</li>
                  <li>• Tumble dry low</li>
                  <li>• Do not bleach</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

import { Product } from "@/types/product";
import tshirt1 from "@/assets/tshirt-1.jpg";
import tshirt2 from "@/assets/tshirt-2.jpg";
import tshirt3 from "@/assets/tshirt-3.jpg";
import tshirt4 from "@/assets/tshirt-4.jpg";
import hoodie1 from "@/assets/hoodie-1.jpg";
import hoodie2 from "@/assets/hoodie-2.jpg";
import jacket1 from "@/assets/jacket-1.jpg";
import jacket2 from "@/assets/jacket-2.jpg";
import sweatshirt1 from "@/assets/sweatshirt-1.jpg";
import cap1 from "@/assets/cap-1.jpg";

export const products: Product[] = [
  // T-Shirts
  {
    id: 1,
    name: "MINIMAL BLACK",
    price: 45,
    image: tshirt1,
    category: "essentials",
    productType: "tshirt",
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Premium black tee with bold minimal graphic. 100% heavyweight cotton.",
    featured: true,
  },
  {
    id: 2,
    name: "BOLD TYPE",
    price: 48,
    image: tshirt2,
    category: "graphics",
    productType: "tshirt",
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Statement typography on premium white cotton. Oversized fit.",
    featured: true,
    isNew: true,
  },
  {
    id: 3,
    name: "CHARCOAL GEO",
    price: 52,
    image: tshirt3,
    category: "graphics",
    productType: "tshirt",
    colors: ["Charcoal", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Geometric design on charcoal base. Limited edition release.",
    featured: true,
  },
  {
    id: 4,
    name: "NEON STRIKE",
    price: 55,
    image: tshirt4,
    category: "signature",
    productType: "tshirt",
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Black tee with electric yellow accents. Signature collection.",
    featured: true,
    onSale: true,
    discount: 10,
  },
  {
    id: 5,
    name: "URBAN BASIC",
    price: 42,
    image: tshirt1,
    category: "essentials",
    productType: "tshirt",
    colors: ["Black", "White", "Charcoal"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Essential black tee. Perfect foundation piece.",
  },
  {
    id: 6,
    name: "STREET CODE",
    price: 50,
    image: tshirt2,
    category: "graphics",
    productType: "tshirt",
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Bold statement graphics. Street-ready design.",
  },
  
  // Hoodies
  {
    id: 7,
    name: "ESSENTIAL HOODIE",
    price: 85,
    image: hoodie1,
    category: "essentials",
    productType: "hoodie",
    colors: ["Black", "Charcoal"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Premium heavyweight hoodie. Minimalist design for everyday wear.",
    featured: true,
  },
  {
    id: 8,
    name: "BOLD STATEMENT HOODIE",
    price: 92,
    image: hoodie2,
    category: "graphics",
    productType: "hoodie",
    colors: ["White", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Oversized hoodie with bold typography. Statement piece.",
    isNew: true,
  },
  
  // Sweatshirts
  {
    id: 9,
    name: "CLASSIC CREWNECK",
    price: 78,
    image: sweatshirt1,
    category: "essentials",
    productType: "sweatshirt",
    colors: ["Charcoal", "Black", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Timeless crewneck sweatshirt. Premium cotton blend.",
  },
  
  // Jackets
  {
    id: 10,
    name: "NEON BOMBER",
    price: 145,
    image: jacket1,
    category: "signature",
    productType: "jacket",
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Bomber jacket with yellow accents. Signature collection.",
    featured: true,
    isNew: true,
  },
  {
    id: 11,
    name: "UTILITY FIELD JACKET",
    price: 165,
    image: jacket2,
    category: "signature",
    productType: "jacket",
    colors: ["Charcoal", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Multi-pocket utility jacket. Built for the streets.",
    onSale: true,
    discount: 15,
  },
  
  // Caps
  {
    id: 12,
    name: "SIGNATURE CAP",
    price: 35,
    image: cap1,
    category: "signature",
    productType: "cap",
    colors: ["Black"],
    sizes: ["ONE SIZE"],
    description: "Snapback cap with yellow branding. Complete your look.",
    isNew: true,
  },
];

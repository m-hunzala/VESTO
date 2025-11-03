export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  productType: "tshirt" | "hoodie" | "sweatshirt" | "jacket" | "cap";
  colors: string[];
  sizes: string[];
  description: string;
  featured?: boolean;
  isNew?: boolean;
  onSale?: boolean;
  discount?: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

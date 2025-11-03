import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

interface ShopFiltersProps {
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedSizes: string[];
  setSelectedSizes: (sizes: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

const productTypes = [
  { value: "all", label: "All Items" },
  { value: "tshirt", label: "T-Shirts" },
  { value: "hoodie", label: "Hoodies" },
  { value: "sweatshirt", label: "Sweatshirts" },
  { value: "jacket", label: "Jackets" },
  { value: "cap", label: "Caps" },
];

const sizes = ["S", "M", "L", "XL", "XXL", "ONE SIZE"];
const colors = ["Black", "White", "Charcoal"];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
];

export const ShopFilters = ({
  selectedType,
  setSelectedType,
  selectedSizes,
  setSelectedSizes,
  selectedColors,
  setSelectedColors,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
}: ShopFiltersProps) => {
  const toggleSize = (size: string) => {
    setSelectedSizes(
      selectedSizes.includes(size)
        ? selectedSizes.filter((s) => s !== size)
        : [...selectedSizes, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(
      selectedColors.includes(color)
        ? selectedColors.filter((c) => c !== color)
        : [...selectedColors, color]
    );
  };

  const hasActiveFilters =
    selectedType !== "all" ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    priceRange[0] !== 0 ||
    priceRange[1] !== 200;

  const clearFilters = () => {
    setSelectedType("all");
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([0, 200]);
  };

  return (
    <div className="space-y-8">
      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="gap-2"
        >
          <X className="h-4 w-4" />
          Clear All Filters
        </Button>
      )}

      {/* Sort */}
      <div>
        <Label className="text-sm font-bold uppercase tracking-wider mb-3 block">
          Sort By
        </Label>
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((option) => (
            <Button
              key={option.value}
              variant={sortBy === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSortBy(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Product Type */}
      <div>
        <Label className="text-sm font-bold uppercase tracking-wider mb-3 block">
          Category
        </Label>
        <div className="flex flex-wrap gap-2">
          {productTypes.map((type) => (
            <Button
              key={type.value}
              variant={selectedType === type.value ? "default" : "outline"}
              onClick={() => setSelectedType(type.value)}
            >
              {type.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <Label className="text-sm font-bold uppercase tracking-wider mb-3 block">
          Size
        </Label>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <Button
              key={size}
              variant={selectedSizes.includes(size) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleSize(size)}
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <Label className="text-sm font-bold uppercase tracking-wider mb-3 block">
          Color
        </Label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <Button
              key={color}
              variant={selectedColors.includes(color) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleColor(color)}
            >
              {color}
            </Button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <Label className="text-sm font-bold uppercase tracking-wider mb-3 block">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </Label>
        <Slider
          min={0}
          max={200}
          step={5}
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          className="mt-2"
        />
      </div>
    </div>
  );
};

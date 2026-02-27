import { ShoppingCart, Plus } from "lucide-react";
import { toast } from "sonner";
import { useAddToCart } from "../hooks/useQueries";
import type { Product } from "../backend.d";
import type { Screen } from "../App";
import { resolveProductImage } from "../utils/productImages";

interface ProductCardProps {
  product: Product;
  navigate: (screen: Screen) => void;
}

export default function ProductCard({ product, navigate }: ProductCardProps) {
  const addToCart = useAddToCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart.mutate(
      { productId: product.id, quantity: BigInt(1) },
      {
        onSuccess: () => toast.success(`${product.name} added to cart!`),
        onError: () => toast.error("Failed to add to cart"),
      }
    );
  };

  const isLowStock = Number(product.stock) < 10 && Number(product.stock) > 0;
  const isOutOfStock = Number(product.stock) === 0;

  return (
    <button
      type="button"
      onClick={() => navigate({ id: "productDetail", productId: product.id })}
      className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200 text-left w-full active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Product image / icon */}
      <div className="relative bg-secondary/50 h-28 flex items-center justify-center overflow-hidden">
        {product.imageUrl ? (
          <img
            src={resolveProductImage(product.imageUrl)}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="text-5xl select-none">🥦</span>
        )}
        {isLowStock && !isOutOfStock && (
          <span className="absolute top-1.5 left-1.5 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            Low Stock
          </span>
        )}
        {isOutOfStock && (
          <span className="absolute top-1.5 left-1.5 bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-2.5">
        <p className="text-sm font-semibold text-foreground line-clamp-1 font-display">
          {product.name}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{product.unit}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-bold text-primary">
            PKR {Number(product.price).toLocaleString()}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock || addToCart.isPending}
            className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 disabled:opacity-40 transition-colors active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            {addToCart.isPending ? (
              <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Plus size={14} strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>
    </button>
  );
}

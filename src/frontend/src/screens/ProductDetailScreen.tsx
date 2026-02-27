import { useState } from "react";
import { Minus, Plus, ShoppingCart, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useGetProduct, useAddToCart } from "../hooks/useQueries";
import AppHeader from "../components/AppHeader";
import type { Screen } from "../App";
import { resolveProductImage } from "../utils/productImages";

interface ProductDetailScreenProps {
  productId: bigint;
  navigate: (screen: Screen) => void;
}

export default function ProductDetailScreen({ productId, navigate }: ProductDetailScreenProps) {
  const [quantity, setQuantity] = useState(1);
  const { data: product, isLoading, isError } = useGetProduct(productId);
  const addToCart = useAddToCart();

  const handleAddToCart = () => {
    if (!product) return;
    addToCart.mutate(
      { productId: product.id, quantity: BigInt(quantity) },
      {
        onSuccess: () => {
          toast.success(`${product.name} added to cart!`);
          navigate({ id: "cart" });
        },
        onError: () => toast.error("Failed to add to cart"),
      }
    );
  };

  const maxQty = product ? Math.min(Number(product.stock), 99) : 99;

  return (
    <div className="animate-fade-in min-h-dvh">
      <AppHeader
        title={product?.name ?? "Product Details"}
        onBack={() => navigate({ id: "categories" })}
        rightElement={
          <button
            type="button"
            onClick={() => navigate({ id: "cart" })}
            className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
            aria-label="View cart"
          >
            <ShoppingCart size={18} className="text-primary" />
          </button>
        }
      />

      {isLoading ? (
        <div className="p-4 space-y-4">
          <Skeleton className="w-full h-64 rounded-2xl" />
          <Skeleton className="h-8 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-4/5 rounded-lg" />
        </div>
      ) : isError || !product ? (
        <div className="text-center py-20 text-muted-foreground px-4">
          <span className="text-5xl">⚠️</span>
          <p className="mt-3 text-sm font-medium">Product not found</p>
          <button
            type="button"
            onClick={() => navigate({ id: "categories" })}
            className="mt-4 text-primary text-sm font-semibold"
          >
            Browse categories
          </button>
        </div>
      ) : (
        <>
          {/* Image */}
          <div className="relative bg-secondary/40 h-60 flex items-center justify-center overflow-hidden">
            {product.imageUrl ? (
              <img
                src={resolveProductImage(product.imageUrl)}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-8xl select-none">🥦</span>
            )}

            {/* Stock badge */}
            <div className="absolute top-3 right-3">
              {Number(product.stock) === 0 ? (
                <Badge variant="destructive">Out of Stock</Badge>
              ) : Number(product.stock) < 10 ? (
                <Badge className="bg-amber-500 text-white hover:bg-amber-500">
                  Only {Number(product.stock)} left
                </Badge>
              ) : (
                <Badge className="bg-primary text-primary-foreground hover:bg-primary">
                  In Stock
                </Badge>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="p-4 space-y-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-bold font-display text-foreground leading-tight flex-1">
                  {product.name}
                </h2>
                <div className="text-right shrink-0">
                  <span className="text-2xl font-bold text-primary">
                    PKR {Number(product.price).toLocaleString()}
                  </span>
                  <p className="text-xs text-muted-foreground">per {product.unit}</p>
                </div>
              </div>

              {product.description && (
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Quantity selector */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">Quantity</span>
              <div className="flex items-center gap-3 bg-secondary rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-full bg-card flex items-center justify-center text-primary disabled:opacity-40 transition-colors hover:bg-white shadow-xs"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} strokeWidth={2.5} />
                </button>
                <span className="text-base font-bold text-foreground w-6 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  disabled={quantity >= maxQty || Number(product.stock) === 0}
                  className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-40 transition-colors hover:bg-primary/90 shadow-xs"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between bg-secondary/50 rounded-xl px-4 py-3">
              <span className="text-sm font-medium text-muted-foreground">Total Amount</span>
              <span className="text-lg font-bold text-primary">
                PKR {(Number(product.price) * quantity).toLocaleString()}
              </span>
            </div>

            {/* Add to Cart Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={addToCart.isPending || Number(product.stock) === 0}
              className="w-full h-12 bg-primary text-primary-foreground rounded-2xl font-bold text-base flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-primary/90 active:scale-[0.98] transition-all shadow-card"
            >
              {addToCart.isPending ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <ShoppingCart size={18} />
              )}
              {addToCart.isPending ? "Adding..." : Number(product.stock) === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

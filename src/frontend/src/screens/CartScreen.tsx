import { ShoppingCart, Trash2, Minus, Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useGetCart, useGetAllProducts, useRemoveFromCart, useUpdateCartQuantity } from "../hooks/useQueries";
import AppHeader from "../components/AppHeader";
import type { Screen } from "../App";

interface CartScreenProps {
  navigate: (screen: Screen) => void;
}

export default function CartScreen({ navigate }: CartScreenProps) {
  const { data: cartItems, isLoading: cartLoading } = useGetCart();
  const { data: allProducts, isLoading: prodLoading } = useGetAllProducts();
  const removeFromCart = useRemoveFromCart();
  const updateQuantity = useUpdateCartQuantity();

  const isLoading = cartLoading || prodLoading;

  // Cross-reference cart items with product data
  const cartWithProducts = (cartItems ?? [])
    .map((item) => {
      const product = (allProducts ?? []).find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter(Boolean) as Array<{ item: { productId: bigint; quantity: bigint }; product: { id: bigint; name: string; price: bigint; unit: string; imageUrl: string; stock: bigint; categoryId: bigint; description: string } }>;

  const subtotal = cartWithProducts.reduce(
    (sum, { item, product }) => sum + Number(product.price) * Number(item.quantity),
    0
  );

  const handleRemove = (productId: bigint, name: string) => {
    removeFromCart.mutate(productId, {
      onSuccess: () => toast.success(`${name} removed from cart`),
      onError: () => toast.error("Failed to remove item"),
    });
  };

  const handleQuantityChange = (productId: bigint, newQty: number) => {
    if (newQty < 1) return;
    updateQuantity.mutate(
      { productId, quantity: BigInt(newQty) },
      { onError: () => toast.error("Failed to update quantity") }
    );
  };

  return (
    <div className="animate-fade-in">
      <AppHeader title="My Cart" variant="primary" />

      {isLoading ? (
        <div className="p-4 space-y-3">
          {(["c1", "c2", "c3"] as const).map((k) => (
            <Skeleton key={k} className="h-24 rounded-2xl" />
          ))}
        </div>
      ) : cartWithProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-4">
            <ShoppingCart size={40} className="text-primary/40" />
          </div>
          <h3 className="text-lg font-bold font-display text-foreground">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs">
            Start adding fresh vegetables to your cart!
          </p>
          <button
            type="button"
            onClick={() => navigate({ id: "home" })}
            className="mt-6 px-6 py-2.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-3">
          {/* Cart items */}
          {cartWithProducts.map(({ item, product }) => (
            <div
              key={item.productId.toString()}
              className="bg-card rounded-2xl p-3 flex gap-3 shadow-xs border border-border"
            >
              {/* Product image */}
              <div className="w-16 h-16 rounded-xl bg-secondary/60 flex items-center justify-center overflow-hidden shrink-0">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl">🥦</span>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-foreground font-display line-clamp-1">
                    {product.name}
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleRemove(product.id, product.name)}
                    disabled={removeFromCart.isPending}
                    className="shrink-0 w-6 h-6 flex items-center justify-center text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                    aria-label={`Remove ${product.name} from cart`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">{product.unit}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-bold text-primary">
                    PKR {(Number(product.price) * Number(item.quantity)).toLocaleString()}
                  </span>
                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 bg-secondary rounded-full px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(product.id, Number(item.quantity) - 1)}
                      disabled={Number(item.quantity) <= 1 || updateQuantity.isPending}
                      className="w-6 h-6 rounded-full bg-card flex items-center justify-center text-primary disabled:opacity-40"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={12} strokeWidth={2.5} />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">
                      {Number(item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(product.id, Number(item.quantity) + 1)}
                      disabled={Number(item.quantity) >= Number(product.stock) || updateQuantity.isPending}
                      className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-40"
                      aria-label="Increase quantity"
                    >
                      <Plus size={12} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Order summary */}
          <div className="bg-card rounded-2xl p-4 shadow-xs border border-border mt-4">
            <h3 className="text-sm font-bold text-foreground font-display mb-3">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal ({cartWithProducts.length} items)</span>
                <span className="font-medium">PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className="text-primary font-medium">Free</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-bold text-primary text-base">PKR {subtotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Checkout button */}
          <button
            type="button"
            onClick={() => navigate({ id: "checkout" })}
            className="w-full h-12 bg-primary text-primary-foreground rounded-2xl font-bold text-base flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.98] transition-all shadow-card"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}

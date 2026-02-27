import { useState } from "react";
import { ArrowLeft, Loader2, CreditCard, Truck } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useGetCart, useGetAllProducts, usePlaceOrder } from "../hooks/useQueries";
import { PaymentMethod } from "../backend.d";
import type { Screen } from "../App";

interface CheckoutScreenProps {
  navigate: (screen: Screen) => void;
}

export default function CheckoutScreen({ navigate }: CheckoutScreenProps) {
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.cashOnDelivery);

  const { data: cartItems } = useGetCart();
  const { data: allProducts } = useGetAllProducts();
  const placeOrder = usePlaceOrder();

  // Cross-reference cart items with products
  const cartWithProducts = (cartItems ?? [])
    .map((item) => {
      const product = (allProducts ?? []).find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter(Boolean) as Array<{
      item: { productId: bigint; quantity: bigint };
      product: { id: bigint; name: string; price: bigint; unit: string };
    }>;

  const total = cartWithProducts.reduce(
    (sum, { item, product }) => sum + Number(product.price) * Number(item.quantity),
    0
  );

  const handlePlaceOrder = () => {
    if (!address.trim()) {
      toast.error("Please enter your delivery address");
      return;
    }
    if (cartWithProducts.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    placeOrder.mutate(
      { deliveryAddress: address.trim(), paymentMethod },
      {
        onSuccess: (orderId) => {
          navigate({ id: "orderSuccess", orderId });
        },
        onError: () => toast.error("Failed to place order. Please try again."),
      }
    );
  };

  return (
    <div className="animate-fade-in min-h-dvh">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 h-14 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate({ id: "cart" })}
          className="w-9 h-9 rounded-full hover:bg-secondary flex items-center justify-center"
          aria-label="Go back to cart"
        >
          <ArrowLeft size={20} strokeWidth={2} />
        </button>
        <h1 className="text-lg font-bold font-display text-foreground">Checkout</h1>
      </header>

      <div className="p-4 space-y-4 pb-8">
        {/* Order summary */}
        <div className="bg-card rounded-2xl p-4 shadow-xs border border-border">
          <h2 className="text-sm font-bold text-foreground font-display mb-3 flex items-center gap-2">
            <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
              {cartWithProducts.length}
            </span>
            Order Summary
          </h2>
          <div className="space-y-2">
            {cartWithProducts.map(({ item, product }) => (
              <div key={item.productId.toString()} className="flex justify-between text-sm">
                <span className="text-foreground">
                  {product.name}
                  <span className="text-muted-foreground ml-1">×{Number(item.quantity)}</span>
                </span>
                <span className="font-medium">
                  PKR {(Number(product.price) * Number(item.quantity)).toLocaleString()}
                </span>
              </div>
            ))}
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-bold text-foreground">Total</span>
              <span className="font-bold text-primary">PKR {total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-card rounded-2xl p-4 shadow-xs border border-border">
          <h2 className="text-sm font-bold text-foreground font-display mb-3">
            Delivery Address
          </h2>
          <Textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full delivery address including area, city..."
            className="min-h-[90px] text-sm resize-none rounded-xl border-border focus:border-primary"
            aria-label="Delivery address"
          />
        </div>

        {/* Payment Method */}
        <div className="bg-card rounded-2xl p-4 shadow-xs border border-border">
          <h2 className="text-sm font-bold text-foreground font-display mb-3">
            Payment Method
          </h2>
          <div className="space-y-2.5">
            {/* Cash on Delivery */}
            <button
              type="button"
              onClick={() => setPaymentMethod(PaymentMethod.cashOnDelivery)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all text-left ${
                paymentMethod === PaymentMethod.cashOnDelivery
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-border/80 bg-card"
              }`}
              aria-pressed={paymentMethod === PaymentMethod.cashOnDelivery}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  paymentMethod === PaymentMethod.cashOnDelivery
                    ? "bg-primary"
                    : "bg-secondary"
                }`}
              >
                <Truck
                  size={18}
                  className={
                    paymentMethod === PaymentMethod.cashOnDelivery
                      ? "text-primary-foreground"
                      : "text-muted-foreground"
                  }
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground">Cash on Delivery</p>
                <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  paymentMethod === PaymentMethod.cashOnDelivery
                    ? "border-primary bg-primary"
                    : "border-border"
                }`}
              >
                {paymentMethod === PaymentMethod.cashOnDelivery && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </button>

            {/* JazzCash */}
            <button
              type="button"
              onClick={() => setPaymentMethod(PaymentMethod.jazzCash)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all text-left ${
                paymentMethod === PaymentMethod.jazzCash
                  ? "border-[#f15a22] bg-[#f15a22]/5"
                  : "border-border hover:border-border/80 bg-card"
              }`}
              aria-pressed={paymentMethod === PaymentMethod.jazzCash}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  paymentMethod === PaymentMethod.jazzCash
                    ? "bg-[#f15a22]"
                    : "bg-secondary"
                }`}
              >
                <CreditCard
                  size={18}
                  className={
                    paymentMethod === PaymentMethod.jazzCash
                      ? "text-white"
                      : "text-muted-foreground"
                  }
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <span>JazzCash</span>
                  <span className="text-[10px] font-bold text-white bg-[#f15a22] px-1.5 py-0.5 rounded-full">
                    Mobile
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">Pay via JazzCash mobile wallet</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  paymentMethod === PaymentMethod.jazzCash
                    ? "border-[#f15a22] bg-[#f15a22]"
                    : "border-border"
                }`}
              >
                {paymentMethod === PaymentMethod.jazzCash && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Place Order Button */}
        <button
          type="button"
          onClick={handlePlaceOrder}
          disabled={placeOrder.isPending || cartWithProducts.length === 0}
          className="w-full h-12 bg-primary text-primary-foreground rounded-2xl font-bold text-base flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-primary/90 active:scale-[0.98] transition-all shadow-card"
        >
          {placeOrder.isPending ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Placing Order...
            </>
          ) : (
            <>
              Place Order · PKR {total.toLocaleString()}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

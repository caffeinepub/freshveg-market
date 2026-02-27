import { CheckCircle2, Package } from "lucide-react";
import type { Screen } from "../App";

interface OrderSuccessScreenProps {
  orderId: bigint;
  navigate: (screen: Screen) => void;
}

export default function OrderSuccessScreen({ orderId, navigate }: OrderSuccessScreenProps) {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center bg-background animate-scale-in">
      {/* Success icon */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle2 size={52} className="text-primary" strokeWidth={1.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
          <Package size={16} className="text-white" />
        </div>
      </div>

      <h1 className="text-2xl font-bold font-display text-foreground">Order Placed!</h1>
      <p className="text-muted-foreground text-sm mt-2 max-w-xs leading-relaxed">
        Your order has been successfully placed. We'll prepare your fresh vegetables right away!
      </p>

      {/* Order ID */}
      <div className="mt-6 bg-card border border-border rounded-2xl px-6 py-4 w-full max-w-xs shadow-xs">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
          Order ID
        </p>
        <p className="text-xl font-bold text-primary font-display">
          #{orderId.toString()}
        </p>
      </div>

      {/* Steps */}
      <div className="mt-6 w-full max-w-xs space-y-2">
        {[
          { icon: "✅", label: "Order Confirmed" },
          { icon: "🧑‍🍳", label: "Being Prepared" },
          { icon: "🚚", label: "Out for Delivery" },
        ].map((step, i) => (
          <div
            key={step.label}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl ${
              i === 0 ? "bg-primary/10" : "bg-secondary/50"
            }`}
          >
            <span className="text-lg">{step.icon}</span>
            <span className={`text-sm font-medium ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>
              {step.label}
            </span>
            {i === 0 && (
              <span className="ml-auto text-[10px] font-bold text-primary bg-primary/15 px-2 py-0.5 rounded-full">
                Active
              </span>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        type="button"
        onClick={() => navigate({ id: "home" })}
        className="mt-8 w-full max-w-xs h-12 bg-primary text-primary-foreground rounded-2xl font-bold text-base hover:bg-primary/90 active:scale-[0.98] transition-all shadow-card"
      >
        Continue Shopping
      </button>

      <p className="mt-4 text-xs text-muted-foreground">
        Questions? Contact us via WhatsApp support
      </p>
    </div>
  );
}

import { Home, Grid3X3, ShoppingCart, User } from "lucide-react";
import { useGetCart } from "../hooks/useQueries";
import type { NavTab } from "../App";

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const tabs: { id: NavTab; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "categories", label: "Categories", icon: Grid3X3 },
  { id: "cart", label: "Cart", icon: ShoppingCart },
  { id: "profile", label: "Profile", icon: User },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { data: cartItems } = useGetCart();
  const cartCount = cartItems?.length ?? 0;

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            type="button"
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 relative transition-colors ${
              isActive ? "text-primary" : "text-muted-foreground"
            }`}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
          >
            {id === "cart" && cartCount > 0 && (
              <span className="absolute top-2 right-1/4 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
            <Icon
              size={22}
              strokeWidth={isActive ? 2.5 : 1.8}
              className={`transition-transform ${isActive ? "scale-110" : ""}`}
            />
            <span className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""}`}>
              {label}
            </span>
            {isActive && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        );
      })}
    </nav>
  );
}

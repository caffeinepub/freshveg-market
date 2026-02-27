import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import BottomNav from "./components/BottomNav";
import WhatsAppFAB from "./components/WhatsAppFAB";
import HomeScreen from "./screens/HomeScreen";
import CategoriesScreen from "./screens/CategoriesScreen";
import CategoryProductsScreen from "./screens/CategoryProductsScreen";
import ProductDetailScreen from "./screens/ProductDetailScreen";
import CartScreen from "./screens/CartScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import ProfileScreen from "./screens/ProfileScreen";
import OrderSuccessScreen from "./screens/OrderSuccessScreen";

export type Screen =
  | { id: "home" }
  | { id: "categories" }
  | { id: "categoryProducts"; categoryId: bigint; categoryName: string }
  | { id: "productDetail"; productId: bigint }
  | { id: "cart" }
  | { id: "checkout" }
  | { id: "orderSuccess"; orderId: bigint }
  | { id: "profile" };

export type NavTab = "home" | "categories" | "cart" | "profile";

export default function App() {
  const [screen, setScreen] = useState<Screen>({ id: "home" });
  const [activeTab, setActiveTab] = useState<NavTab>("home");

  const navigate = (newScreen: Screen) => {
    setScreen(newScreen);
    if (
      newScreen.id === "home" ||
      newScreen.id === "categories" ||
      newScreen.id === "cart" ||
      newScreen.id === "profile"
    ) {
      setActiveTab(newScreen.id as NavTab);
    }
  };

  const handleTabChange = (tab: NavTab) => {
    setActiveTab(tab);
    setScreen({ id: tab });
  };

  const renderScreen = () => {
    switch (screen.id) {
      case "home":
        return <HomeScreen navigate={navigate} />;
      case "categories":
        return <CategoriesScreen navigate={navigate} />;
      case "categoryProducts":
        return (
          <CategoryProductsScreen
            categoryId={screen.categoryId}
            categoryName={screen.categoryName}
            navigate={navigate}
          />
        );
      case "productDetail":
        return <ProductDetailScreen productId={screen.productId} navigate={navigate} />;
      case "cart":
        return <CartScreen navigate={navigate} />;
      case "checkout":
        return <CheckoutScreen navigate={navigate} />;
      case "orderSuccess":
        return <OrderSuccessScreen orderId={screen.orderId} navigate={navigate} />;
      case "profile":
        return <ProfileScreen navigate={navigate} />;
      default:
        return <HomeScreen navigate={navigate} />;
    }
  };

  const showBottomNav = !["checkout", "orderSuccess", "productDetail", "categoryProducts"].includes(
    screen.id
  );

  return (
    <div className="app-shell">
      <Toaster position="top-center" />
      <div className={showBottomNav ? "page-content" : ""}>
        {renderScreen()}
      </div>
      {showBottomNav && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
      <WhatsAppFAB />
    </div>
  );
}

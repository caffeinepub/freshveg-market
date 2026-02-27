import { Leaf, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllCategories, useGetAllProducts } from "../hooks/useQueries";
import ProductCard from "../components/ProductCard";
import type { Screen } from "../App";

interface HomeScreenProps {
  navigate: (screen: Screen) => void;
}

const CATEGORY_EMOJI_MAP: Record<string, string> = {
  default: "🥦",
};

export default function HomeScreen({ navigate }: HomeScreenProps) {
  const { data: categories, isLoading: catLoading } = useGetAllCategories();
  const { data: products, isLoading: prodLoading } = useGetAllProducts();

  // Show first 6 products as "featured"
  const featuredProducts = products?.slice(0, 6) ?? [];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground px-4 pt-10 pb-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Leaf size={18} className="text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display leading-none">FreshVeg Market</h1>
              <p className="text-xs text-white/80 mt-0.5">Farm fresh, delivered fast 🌱</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative mx-4 mt-4 rounded-2xl overflow-hidden h-44 bg-secondary">
        <img
          src="/assets/generated/hero-vegetables.dim_800x400.jpg"
          alt="Fresh vegetables"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-transparent flex flex-col justify-center px-5">
          <p className="text-white text-xs font-medium uppercase tracking-wider mb-1">
            Today's Deals
          </p>
          <h2 className="text-white text-xl font-bold font-display leading-tight">
            Fresh &amp; Organic<br />Vegetables
          </h2>
          <button
            type="button"
            onClick={() => navigate({ id: "categories" })}
            className="mt-3 inline-flex items-center gap-1 bg-white text-primary text-xs font-bold px-3 py-1.5 rounded-full w-fit"
          >
            Shop Now <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* Categories Section */}
      <section className="mt-5 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold font-display text-foreground">Shop by Category</h2>
          <button
            type="button"
            onClick={() => navigate({ id: "categories" })}
            className="text-xs text-primary font-semibold flex items-center gap-0.5"
          >
            View all <ChevronRight size={12} />
          </button>
        </div>

        <div className="scroll-row">
          {catLoading
            ? (["c1", "c2", "c3", "c4", "c5"] as const).map((k) => (
                <Skeleton key={k} className="w-20 h-20 rounded-2xl shrink-0" />
              ))
            : (categories ?? []).map((cat) => (
                <button
                  type="button"
                  key={cat.id.toString()}
                  onClick={() =>
                    navigate({
                      id: "categoryProducts",
                      categoryId: cat.id,
                      categoryName: cat.name,
                    })
                  }
                  className="shrink-0 flex flex-col items-center justify-center gap-1.5 w-20 h-20 bg-card rounded-2xl shadow-xs border border-border hover:border-primary/40 hover:bg-secondary/50 transition-all active:scale-95"
                >
                  <span className="text-2xl leading-none">{cat.emoji || "🥦"}</span>
                  <span className="text-[10px] font-semibold text-foreground text-center leading-tight px-1 line-clamp-2">
                    {cat.name}
                  </span>
                </button>
              ))}
        </div>
      </section>

      {/* Fresh Products Section */}
      <section className="mt-5 px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold font-display text-foreground">Fresh Products</h2>
          <button
            type="button"
            onClick={() => navigate({ id: "categories" })}
            className="text-xs text-primary font-semibold flex items-center gap-0.5"
          >
            View all <ChevronRight size={12} />
          </button>
        </div>

        {prodLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {(["p1", "p2", "p3", "p4", "p5", "p6"] as const).map((k) => (
              <Skeleton key={k} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            <span className="text-4xl">🌱</span>
            <p className="mt-2 text-sm">No products available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id.toString()} product={product} navigate={navigate} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

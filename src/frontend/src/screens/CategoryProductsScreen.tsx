import { Skeleton } from "@/components/ui/skeleton";
import { useGetProductsByCategory } from "../hooks/useQueries";
import ProductCard from "../components/ProductCard";
import AppHeader from "../components/AppHeader";
import type { Screen } from "../App";

interface CategoryProductsScreenProps {
  categoryId: bigint;
  categoryName: string;
  navigate: (screen: Screen) => void;
}

export default function CategoryProductsScreen({
  categoryId,
  categoryName,
  navigate,
}: CategoryProductsScreenProps) {
  const { data: products, isLoading, isError } = useGetProductsByCategory(categoryId);

  return (
    <div className="animate-fade-in min-h-dvh">
      <AppHeader
        title={categoryName}
        onBack={() => navigate({ id: "categories" })}
      />

      <div className="p-4">
        {isError && (
          <div className="text-center py-10 text-destructive">
            <span className="text-4xl">⚠️</span>
            <p className="mt-2 text-sm font-medium">Failed to load products</p>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {(["p1", "p2", "p3", "p4"] as const).map((k) => (
              <Skeleton key={k} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : (products ?? []).length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <span className="text-5xl">🌱</span>
            <p className="mt-3 text-sm font-medium">No products in this category</p>
            <p className="text-xs mt-1">Check back soon for fresh arrivals!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {(products ?? []).map((product) => (
              <ProductCard key={product.id.toString()} product={product} navigate={navigate} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

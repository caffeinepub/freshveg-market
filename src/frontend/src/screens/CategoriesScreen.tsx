import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllCategories } from "../hooks/useQueries";
import AppHeader from "../components/AppHeader";
import type { Screen } from "../App";

interface CategoriesScreenProps {
  navigate: (screen: Screen) => void;
}

export default function CategoriesScreen({ navigate }: CategoriesScreenProps) {
  const { data: categories, isLoading, isError } = useGetAllCategories();

  return (
    <div className="animate-fade-in">
      <AppHeader title="All Categories" variant="primary" />

      <div className="p-4">
        {isError && (
          <div className="text-center py-10 text-destructive">
            <span className="text-4xl">⚠️</span>
            <p className="mt-2 text-sm font-medium">Failed to load categories</p>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {(["k1", "k2", "k3", "k4", "k5", "k6"] as const).map((k) => (
              <Skeleton key={k} className="h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {(categories ?? []).map((cat) => (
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
                className="bg-card rounded-2xl p-4 text-left shadow-xs border border-border hover:border-primary/50 hover:shadow-card transition-all duration-200 active:scale-[0.97]"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl mb-2">
                  {cat.emoji || "🥦"}
                </div>
                <h3 className="text-sm font-bold text-foreground font-display leading-tight">
                  {cat.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </button>
            ))}

            {!isLoading && (categories ?? []).length === 0 && (
              <div className="col-span-2 text-center py-10 text-muted-foreground">
                <span className="text-4xl">🌿</span>
                <p className="mt-2 text-sm">No categories found</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

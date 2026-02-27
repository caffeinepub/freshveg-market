import { ArrowLeft } from "lucide-react";

interface AppHeaderProps {
  title: string;
  onBack?: () => void;
  rightElement?: React.ReactNode;
  variant?: "primary" | "white";
}

export default function AppHeader({
  title,
  onBack,
  rightElement,
  variant = "white",
}: AppHeaderProps) {
  const isPrimary = variant === "primary";

  return (
    <header
      className={`sticky top-0 z-50 flex items-center h-14 px-4 gap-3 ${
        isPrimary
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground border-b border-border"
      }`}
    >
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
            isPrimary
              ? "hover:bg-white/20 text-primary-foreground"
              : "hover:bg-secondary text-foreground"
          }`}
          aria-label="Go back"
        >
          <ArrowLeft size={20} strokeWidth={2} />
        </button>
      )}
      <h1
        className={`flex-1 text-lg font-bold font-display truncate ${
          isPrimary ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h1>
      {rightElement && <div className="flex items-center">{rightElement}</div>}
    </header>
  );
}

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

const sizeClasses = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-[3px]",
};

export function Loader({ size = "md", label, className = "" }: LoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
    >
      <div
        className={`animate-spin rounded-full border-violet-300 border-t-violet-600 dark:border-violet-500/30 dark:border-t-violet-500 ${sizeClasses[size]}`}
      />
      {label && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
      )}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader size="lg" label="Loading todos..." />
    </div>
  );
}

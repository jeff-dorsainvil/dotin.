interface FrequencyButtonProps {
  option: "daily" | "weekly";
  currentFrequency: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

export function FrequencyButton({
  option,
  currentFrequency,
  onClick,
  children,
  className,
}: Readonly<FrequencyButtonProps>) {
  const isSelected = option === currentFrequency;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs transition-colors ${
        isSelected
          ? "text-primary font-medium"
          : "text-text-secondary hover:text-text-primary"
      } ${className || ""}`}
    >
      {children}
    </button>
  );
}

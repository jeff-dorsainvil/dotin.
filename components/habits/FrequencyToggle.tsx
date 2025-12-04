interface FrequencyToggleProps {
  option: "daily" | "weekly";
  currentFrequency: string;
  onClick: () => void;
  children: React.ReactNode;
}

export function FrequencyToggle({
  option,
  currentFrequency,
  onClick,
  children,
}: FrequencyToggleProps) {
  const isSelected = option === currentFrequency;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs transition-colors ${
        isSelected
          ? "text-white font-medium"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

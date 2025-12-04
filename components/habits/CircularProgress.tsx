type CircularProgressProps = {
  progress: number;
};

export function CircularProgress({
  progress,
}: Readonly<CircularProgressProps>) {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-8 h-8 flex items-center justify-center">
      <svg className="transform -rotate-90 w-8 h-8">
        <circle
          className="text-background-light"
          strokeWidth="2"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="16"
          cy="16"
        />
        <circle
          className="text-secondary transition-all duration-300 ease-in-out"
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="16"
          cy="16"
        />
      </svg>
      <span className="absolute text-[10px] font-medium text-secondary">
        {Math.round(progress)}%
      </span>
    </div>
  );
}

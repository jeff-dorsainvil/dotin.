interface AuthErrorProps {
  message: string;
  onDismiss: () => void;
}

export function AuthError({ message, onDismiss }: AuthErrorProps) {
  return (
    <div className="bg-destructive/15 text-destructive p-3 rounded-md mt-2 flex justify-between items-center">
      <p className="text-sm">{message}</p>
      <button
        onClick={onDismiss}
        className="text-destructive hover:text-destructive/80"
      >
        ×
      </button>
    </div>
  );
}
